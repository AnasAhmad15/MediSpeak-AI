"use client";

import { type ChangeEvent, useCallback, useState } from "react";
import { FileText, Stethoscope, UploadCloud } from "lucide-react";
import VoiceConsultant from "@/components/VoiceConsultant";

export default function Home() {
  const [extractedText, setExtractedText] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFileChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];

      if (!file) return;

      setError(null);
      setIsProcessing(true);

      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/parse-pdf", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          let message = "Failed to process PDF";
          try {
            const json = (await response.json()) as {
              error?: string;
              stage?: string;
              message?: string;
            };
            if (json.error) message = json.error;
            if (json.stage) message += ` (stage: ${json.stage})`;
            if (json.message) message += `: ${json.message}`;
          } catch {
            // ignore
          }
          setExtractedText(null);
          setError(message);
          return;
        }

        const json = (await response.json()) as { text: string };
        setExtractedText(json.text);
      } catch {
        setExtractedText(null);
        setError("Failed to process PDF");
      } finally {
        setIsProcessing(false);
      }
    },
    []
  );
 
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-teal-50 via-white to-white">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[34rem] w-[34rem] rounded-full bg-emerald-200/40 blur-3xl" />

      <div className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-5 py-12 sm:px-6">
        <main className="w-full">
          <div className="mb-6 flex flex-col gap-3">
            <div className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white shadow-sm">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
                  MediSpeak AI
                </h1>
                <p className="text-sm text-zinc-600">
                  Upload a report. Get a calm, real-time voice explanation.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-600 text-xs font-semibold text-white">
                  1
                </div>
                <span className="text-xs font-medium text-zinc-700">
                  Upload
                </span>
              </div>
              <div className="h-px w-10 bg-teal-200" />
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                    extractedText !== null
                      ? "bg-teal-600 text-white"
                      : "bg-white text-zinc-400 ring-1 ring-zinc-200"
                  }`}
                >
                  2
                </div>
                <span
                  className={`text-xs font-medium ${
                    extractedText !== null ? "text-zinc-700" : "text-zinc-400"
                  }`}
                >
                  Consult
                </span>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-teal-100/70 bg-white/70 shadow-[0_25px_60px_-35px_rgba(13,148,136,0.45)] backdrop-blur">
            <div className="grid gap-6 p-6 sm:p-8">
              <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <UploadCloud className="h-5 w-5 text-teal-600" />
                    <h2 className="text-base font-semibold text-zinc-900">
                      Upload Report
                    </h2>
                  </div>

                  <div className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 ring-1 ring-teal-100">
                    PDF
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="group relative flex cursor-pointer items-center justify-between overflow-hidden rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white px-5 py-4 transition hover:border-teal-200 hover:shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-sm">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-zinc-900">
                          Select a PDF medical report
                        </div>
                        <div className="text-xs text-zinc-600">
                          We’ll extract text (and OCR scanned pages when needed).
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white px-3 py-2 text-xs font-medium text-teal-700 ring-1 ring-teal-100 transition group-hover:ring-teal-200">
                      Choose file
                    </div>

                    <input
                      type="file"
                      accept=".pdf"
                      onChange={onFileChange}
                      className="hidden"
                    />
                  </label>

                  {isProcessing ? (
                    <div className="flex items-center gap-2 text-sm font-medium text-teal-700">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-teal-200 border-t-teal-600" />
                      Processing...
                    </div>
                  ) : null}

                  {error ? (
                    <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  ) : null}
                </div>
              </section>

              {extractedText !== null ? (
                <section className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50/70 to-white p-5 shadow-sm">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-5 w-5 text-teal-600" />
                      <h2 className="text-base font-semibold text-zinc-900">
                        Consultation
                      </h2>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-teal-700 ring-1 ring-teal-100">
                      <span className="h-2 w-2 rounded-full bg-teal-500" />
                      Report Ready
                    </div>
                  </div>

                  <div className="rounded-2xl border border-teal-100 bg-white/80 p-4 backdrop-blur">
                    <VoiceConsultant medicalReportText={extractedText} />
                  </div>
                </section>
              ) : null}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-xs leading-5 text-zinc-600">
            <span className="font-semibold text-zinc-900">Disclaimer:</span> This is an AI-generated educational consultation and is not a substitute for professional medical advice, diagnosis, or treatment.
          </div>
        </main>
      </div>
    </div>
  );
}
