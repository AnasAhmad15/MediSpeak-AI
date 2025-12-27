import { NextResponse } from "next/server";
import { createRequire } from "node:module";

export const runtime = "nodejs";

function cleanExtractedText(input: string) {
  return input.replace(/\n+/g, " ").replace(/\s{2,}/g, " ").trim();
}

async function ocrPdf(buffer: Buffer) {
  const require = createRequire(import.meta.url);

  const pdfjs = (await import("pdfjs-dist/legacy/build/pdf.mjs")) as {
    getDocument: (src: { data: Uint8Array }) => { promise: Promise<any> };
    GlobalWorkerOptions?: { workerSrc?: string };
    disableWorker?: boolean;
  };

  if (pdfjs.GlobalWorkerOptions) {
    pdfjs.GlobalWorkerOptions.workerSrc = "";
  }

  if ("disableWorker" in pdfjs) {
    pdfjs.disableWorker = true;
  }

  const { createCanvas } = require("@napi-rs/canvas") as {
    createCanvas: (width: number, height: number) => any;
  };

  const { createWorker } = require("tesseract.js") as {
    createWorker: () => Promise<{
      loadLanguage: (lang: string) => Promise<void>;
      initialize: (lang: string) => Promise<void>;
      recognize: (image: Buffer) => Promise<{ data: { text: string } }>;
      terminate: () => Promise<void>;
    }>;
  };

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buffer) });
  const doc = await loadingTask.promise;

  const maxPages = Math.min(doc.numPages ?? 1, 3);

  const worker = await createWorker();
  await worker.loadLanguage("eng");
  await worker.initialize("eng");

  try {
    let combined = "";

    for (let pageNumber = 1; pageNumber <= maxPages; pageNumber += 1) {
      const page = await doc.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 2 });
      const canvas = createCanvas(
        Math.ceil(viewport.width),
        Math.ceil(viewport.height)
      );
      const ctx = canvas.getContext("2d");

      await page.render({ canvasContext: ctx, viewport }).promise;

      const pngBuffer = canvas.toBuffer("image/png");
      const result = await worker.recognize(pngBuffer);
      combined += `\n${result.data.text ?? ""}`;
    }

    return combined;
  } finally {
    await worker.terminate();
  }
}

export async function POST(request: Request) {
  let stage = "init";

  try {
    stage = "load-pdf-parse";
    const require = createRequire(import.meta.url);
    const pdfParseModule = require("pdf-parse") as unknown;

    const pdf = (
      typeof pdfParseModule === "function"
        ? pdfParseModule
        : (pdfParseModule as { default?: unknown })?.default
    ) as ((buffer: Buffer) => Promise<{ text?: string }>) | undefined;

    if (typeof pdf !== "function") {
      console.error("pdf-parse did not export a callable function", pdfParseModule);
      return NextResponse.json(
        { error: "Failed to load PDF parser" },
        { status: 500 }
      );
    }

    stage = "read-formdata";
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    stage = "pdf-parse";
    let parsedText = "";
    try {
      const result = await pdf(buffer);
      parsedText = cleanExtractedText(result.text ?? "");
    } catch (err) {
      console.error("pdf-parse failed; will try OCR fallback", err);
      parsedText = "";
    }

    let text = parsedText;

    if (text.length < 40) {
      stage = "ocr";
      const ocrText = await ocrPdf(buffer);
      text = cleanExtractedText(ocrText);
    }

    if (!text) {
      return NextResponse.json(
        { error: "No readable text found in the PDF" },
        { status: 422 }
      );
    }

    return NextResponse.json({ text });
  } catch (err) {
    console.error(`Failed to parse PDF (stage: ${stage})`, err);

    const message = err instanceof Error ? err.message : "Unknown error";
    const details =
      process.env.NODE_ENV === "development"
        ? { stage, message }
        : { stage };

    return NextResponse.json(
      { error: "Failed to parse PDF", ...details },
      { status: 500 }
    );
  }
}
