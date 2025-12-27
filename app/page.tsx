import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Mic,
  ShieldAlert,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05060a] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-teal-500/20 blur-3xl" />
        <div className="absolute -right-56 top-10 h-[40rem] w-[40rem] rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute bottom-[-18rem] left-1/2 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
        <header className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur">
              <Stethoscope className="h-5 w-5 text-emerald-200" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wide text-white">
                MediSpeak AI
              </div>
              <div className="text-xs text-white/60">
                Your medical report, explained in simple language.
              </div>
            </div>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href="/consult"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15"
            >
              Open Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <main className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <section>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10">
              <Sparkles className="h-4 w-4 text-emerald-200" />
              Voice-first medical explanation
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Understand your medical report.
              <span className="block bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent">
                Calm. Clear. Real-time.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-6 text-white/70 sm:text-base">
              Upload your PDF report, then talk to a voice AI assistant that explains
              findings in simple language. Built for clarity, not complexity.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/consult"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-[0_18px_60px_-20px_rgba(45,212,191,0.65)] transition hover:brightness-105"
              >
                Start (Upload + Consult)
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/consult"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/8 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white/12"
              >
                Go to Upload Page
                <FileText className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur">
                <div className="mb-1 inline-flex items-center gap-2 text-xs font-medium text-white/70">
                  <FileText className="h-4 w-4 text-emerald-200" />
                  PDF reports
                </div>
                <div className="text-sm font-semibold text-white">
                  Text extraction + OCR
                </div>
                <div className="mt-1 text-xs text-white/60">
                  Works with scanned pages too.
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur">
                <div className="mb-1 inline-flex items-center gap-2 text-xs font-medium text-white/70">
                  <Mic className="h-4 w-4 text-cyan-200" />
                  Voice consult
                </div>
                <div className="text-sm font-semibold text-white">
                  Real-time conversation
                </div>
                <div className="mt-1 text-xs text-white/60">
                  Ask “What does this mean?”
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur">
                <div className="mb-1 inline-flex items-center gap-2 text-xs font-medium text-white/70">
                  <ShieldAlert className="h-4 w-4 text-amber-200" />
                  Safety-first
                </div>
                <div className="text-sm font-semibold text-white">
                  Clear disclaimer
                </div>
                <div className="mt-1 text-xs text-white/60">
                  Educational use only.
                </div>
              </div>
            </div>
          </section>

          <section className="relative">
            <div className="relative overflow-hidden rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur">
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent" />
              <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10">
                    Live preview
                  </div>
                  <div className="text-xs text-white/60">MediSpeak AI</div>
                </div>

                <div className="grid gap-3">
                  <div className="rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
                    <div className="text-xs font-medium text-white/70">
                      Step 1
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      Upload your PDF report
                    </div>
                    <div className="mt-1 text-xs text-white/60">
                      We extract the important text (OCR if required).
                    </div>
                  </div>
                  <div className="rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
                    <div className="text-xs font-medium text-white/70">
                      Step 2
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      Start a voice consultation
                    </div>
                    <div className="mt-1 text-xs text-white/60">
                      Get a calm explanation and ask follow-up questions.
                    </div>
                  </div>
                  <div className="rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
                    <div className="text-xs font-medium text-white/70">
                      Step 3
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      Verify with a clinician
                    </div>
                    <div className="mt-1 text-xs text-white/60">
                      Use this for education, not diagnosis.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <section className="mt-10">
          <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-xs leading-5 text-white/70 backdrop-blur sm:px-6 sm:py-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/8 ring-1 ring-white/10">
                <ShieldAlert className="h-4 w-4 text-amber-200" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">
                  Disclaimer
                </div>
                <div className="mt-1">
                  This is an AI-generated educational consultation and is not a
                  substitute for professional medical advice, diagnosis, or
                  treatment.
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-7 text-xs text-white/55 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} MediSpeak AI. Educational use only.
          </div>
          <div className="flex items-center gap-3">
            <Link href="/consult" className="transition hover:text-white">
              Upload & Consult
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
