import Link from "next/link";
import {
  AlertOctagon,
  ArrowRight,
  CheckSquare,
  Lock,
  PhoneCall,
  Search,
  ShieldCheck,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#EFF6FF]">
      {/* Sticky Top Navbar */}
      <nav className="sticky top-0 z-20 border-b border-blue-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E40AF] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-[#1E3A8A]">
                CalmShield
              </span>
              <span className="hidden text-xs font-medium text-slate-500 sm:block">
                Anti-Scam &amp; Digital Arrest Helper
              </span>
            </div>
          </Link>

          <Link
            href="/panic"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#DC2626] px-3.5 py-2 text-sm font-bold text-white transition duration-150 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <PhoneCall className="h-4 w-4" />
            Panic Mode
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
        {/* Hero */}
        <section className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
            <ShieldCheck className="h-4 w-4" />
            Free • No Login • Zero Data Stored
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Take a deep breath.{" "}
            <span className="text-[#1E40AF]">
              &ldquo;Digital arrest&rdquo; does not exist in Indian law.
            </span>
          </h1>

          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            Real Police, CBI, Customs, or Courts never arrest anyone on a video call and never ask you to transfer money to clear your name.
          </p>
        </section>

        {/* 3 Giant Action Cards */}
        <section className="space-y-4" aria-label="Main actions">
          <Link
            href="/panic"
            className="group flex min-h-[108px] cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 border-[#DC2626] bg-[#DC2626] p-5 text-white transition duration-150 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <AlertOctagon className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold">
                  Someone is calling me right now
                </h2>
                <p className="mt-1 text-base text-red-100">
                  Open Panic Mode: calm steps, hang up &amp; alert family
                </p>
              </div>
            </div>
            <ArrowRight className="h-6 w-6 shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/analyze"
            className="group flex min-h-[108px] cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 border-[#1E40AF] bg-white p-5 text-slate-900 transition duration-150 hover:bg-blue-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#1E40AF]">
                <Search className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#1E3A8A]">
                  Check a message, call, or notice
                </h2>
                <p className="mt-1 text-base text-slate-600">
                  Paste text, speak, or upload a screenshot for instant AI check
                </p>
              </div>
            </div>
            <ArrowRight className="h-6 w-6 shrink-0 text-[#1E40AF] transition-transform duration-150 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/check"
            className="group flex min-h-[108px] cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 border-[#BFDBFE] bg-white p-5 text-slate-900 transition duration-150 hover:border-blue-400 hover:bg-blue-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <CheckSquare className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Quick Reality Check (no typing)
                </h2>
                <p className="mt-1 text-base text-slate-600">
                  Answer 6 simple yes/no questions — works even offline
                </p>
              </div>
            </div>
            <ArrowRight className="h-6 w-6 shrink-0 text-slate-500 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </section>

        {/* Trust & Privacy Strip */}
        <footer className="mt-10 rounded-2xl border border-[#BFDBFE] bg-white p-4 text-sm text-slate-600">
          <div className="flex items-start gap-3">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#1E40AF]" />
            <p>
              <strong className="text-slate-900">Privacy-first:</strong> We never store your messages. Aadhaar, PAN, phone, and UPI numbers are automatically hidden before AI analysis.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
