"use client";

import { useEffect, useMemo, useState } from "react";
import Vapi from "@vapi-ai/web";
import { ChevronLeft, ChevronRight } from "lucide-react";

type VoiceConsultantProps = {
  medicalReportText: string;
};

export default function VoiceConsultant({
  medicalReportText,
}: VoiceConsultantProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "starting" | "listening" | "speaking" | "ended" | "error"
  >("idle");
  const [lastError, setLastError] = useState<string | null>(null);
  const [lastTranscript, setLastTranscript] = useState<string | null>(null);

  const assistantId = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID;

  const vapi = useMemo(() => {
    const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;

    if (!publicKey) {
      return null;
    }

    return new Vapi(publicKey);
  }, []);

  useEffect(() => {
    if (!vapi) return;

    const onCallStart = () => setIsListening(true);
    const onCallEnd = () => setIsListening(false);

    const onSpeechStart = () => setIsSpeaking(true);
    const onSpeechEnd = () => setIsSpeaking(false);

    const onError = (e: unknown) => {
      const message = e instanceof Error ? e.message : String(e);
      setLastError(message);
      setStatus("error");
    };

    const onMessage = (message: unknown) => {
      const m = message as { type?: string; role?: string; transcript?: string };
      if (m?.type === "transcript" && typeof m.transcript === "string") {
        setLastTranscript(`${m.role ?? "unknown"}: ${m.transcript}`);
      }
    };

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("message", onMessage);
    vapi.on("error", onError);

    return () => {
      (vapi as unknown as { off?: (event: string, cb: () => void) => void })
        .off?.("call-start", onCallStart);
      (vapi as unknown as { off?: (event: string, cb: () => void) => void })
        .off?.("call-end", onCallEnd);
      (vapi as unknown as { off?: (event: string, cb: () => void) => void })
        .off?.("speech-start", onSpeechStart);
      (vapi as unknown as { off?: (event: string, cb: () => void) => void })
        .off?.("speech-end", onSpeechEnd);
      (vapi as unknown as { off?: (event: string, cb: (arg: unknown) => void) => void })
        .off?.("message", onMessage);
      (vapi as unknown as { off?: (event: string, cb: (arg: unknown) => void) => void })
        .off?.("error", onError);

      (
        vapi as unknown as { removeListener?: (event: string, cb: () => void) => void }
      ).removeListener?.("call-start", onCallStart);
      (
        vapi as unknown as { removeListener?: (event: string, cb: () => void) => void }
      ).removeListener?.("call-end", onCallEnd);
      (
        vapi as unknown as { removeListener?: (event: string, cb: () => void) => void }
      ).removeListener?.("speech-start", onSpeechStart);
      (
        vapi as unknown as { removeListener?: (event: string, cb: () => void) => void }
      ).removeListener?.("speech-end", onSpeechEnd);
      (
        vapi as unknown as { removeListener?: (event: string, cb: (arg: unknown) => void) => void }
      ).removeListener?.("message", onMessage);
      (
        vapi as unknown as { removeListener?: (event: string, cb: (arg: unknown) => void) => void }
      ).removeListener?.("error", onError);
    };
  }, [vapi]);

  useEffect(() => {
    if (isListening) setStatus("listening");
    if (!isListening && status === "listening") setStatus("ended");
  }, [isListening, status]);

  useEffect(() => {
    if (isSpeaking) setStatus("speaking");
  }, [isSpeaking]);

  const startConsultation = async () => {
    if (!vapi || !assistantId) return;

    setLastError(null);
    setLastTranscript(null);
    setStatus("starting");

    try {
      await vapi.start(assistantId, {
        variableValues: {
          report_context: medicalReportText.slice(0, 12000),
        },
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      setLastError(message);
      setStatus("error");
    }
  };

  const stopConsultation = () => {
    if (!vapi) return;
    try {
      vapi.stop();
    } catch {
      // ignore
    }
  };

  const disabled = !vapi || !assistantId;

  const statusLabel =
    status === "idle"
      ? "Ready"
      : status === "starting"
        ? "Connecting"
        : status === "listening"
          ? "Listening"
          : status === "speaking"
            ? "Speaking"
            : status === "ended"
              ? "Ended"
              : "Error";

  return (
    <div className="grid gap-4">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1220] via-[#0b1220] to-[#0b2a2d] p-5 shadow-[0_30px_90px_-45px_rgba(0,0,0,0.65)]">
        <div className="pointer-events-none absolute inset-0 opacity-80">
          <div className="absolute -left-24 -top-28 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-28 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        </div>

        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 backdrop-blur transition hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="min-w-0 text-center">
              <div className="text-2xl font-semibold tracking-tight text-white">
                Nova
              </div>
              <div className="text-xs font-medium text-white/60">
                Calm · Mid-range Voice
              </div>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 backdrop-blur transition hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center">
            <div className="relative">
              <div className="h-44 w-44 rounded-full bg-gradient-to-br from-teal-300/30 via-sky-300/25 to-emerald-300/30 blur-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className={`h-24 w-24 rounded-full bg-gradient-to-br from-teal-300 via-sky-300 to-emerald-300 shadow-[0_0_60px_rgba(45,212,191,0.35)] ${
                    isListening ? "animate-pulse" : "opacity-70"
                  }`}
                />
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-full bg-white/5" />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-white/10 px-10 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-60"
              onClick={isListening ? stopConsultation : startConsultation}
              disabled={disabled && !isListening}
            >
              {isListening ? "Stop" : "Start"}
            </button>
          </div>

          <div className="mt-4 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/20 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10">
              <span
                className={`h-2 w-2 rounded-full ${
                  status === "error"
                    ? "bg-red-500"
                    : isSpeaking
                      ? "bg-emerald-400"
                      : isListening
                        ? "bg-teal-400"
                        : "bg-white/30"
                }`}
              />
              {statusLabel}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-700">
        This is an AI-generated educational consultation and is not a substitute for professional medical advice, diagnosis, or treatment.
      </div>

      <div className="grid gap-2">
        {lastTranscript ? (
          <div className="rounded-2xl border border-teal-100 bg-teal-50/40 px-4 py-3 text-xs text-zinc-700">
            <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-teal-800/70">
              Transcript
            </div>
            <div className="whitespace-pre-wrap break-words">{lastTranscript}</div>
          </div>
        ) : null}

        {lastError ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
            <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-red-600">
              Error
            </div>
            <div className="whitespace-pre-wrap break-words">{lastError}</div>
          </div>
        ) : null}

        {!assistantId ? (
          <div className="rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            Missing NEXT_PUBLIC_VAPI_ASSISTANT_ID
          </div>
        ) : null}

        {!process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY ? (
          <div className="rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            Missing NEXT_PUBLIC_VAPI_PUBLIC_KEY
          </div>
        ) : null}
      </div>
    </div>
  );
}
