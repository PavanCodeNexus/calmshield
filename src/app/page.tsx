import Link from "next/link";
import { AlertOctagon, CheckSquare, Search, ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      {/* Header */}
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              CalmShield
            </h1>
            <p className="text-sm text-slate-600">
              Digital Arrest & Fake Police Scam Helper
            </p>
          </div>
        </div>
      </header>

      {/* Truth Banner */}
      <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
        <p className="text-base font-bold">
          Take a deep breath. &ldquo;Digital arrest&rdquo; does not exist in Indian law.
        </p>
        <p className="mt-1 text-sm text-amber-900">
          Real Police, CBI, Customs, or Courts never arrest anyone on a video call and never ask you to transfer money to clear your name.
        </p>
      </div>

      {/* 3 Giant Action Cards */}
      <div className="space-y-4">
        <Link
          href="/panic"
          className="flex min-h-[104px] items-center gap-4 rounded-2xl border-2 border-red-700 bg-red-700 p-5 text-white shadow-sm transition hover:bg-red-800"
        >
          <AlertOctagon className="h-10 w-10 shrink-0" />
          <div>
            <h2 className="text-xl font-extrabold">
              Someone is calling me right now
            </h2>
            <p className="mt-1 text-base text-red-100">
              Open Panic Mode: calm steps + hang up + alert family
            </p>
          </div>
        </Link>

        <Link
          href="/analyze"
          className="flex min-h-[104px] items-center gap-4 rounded-2xl border-2 border-slate-900 bg-white p-5 text-slate-900 shadow-sm transition hover:bg-slate-50"
        >
          <Search className="h-10 w-10 shrink-0 text-slate-900" />
          <div>
            <h2 className="text-xl font-extrabold">
              Check a message, call, or notice
            </h2>
            <p className="mt-1 text-base text-slate-600">
              Paste text, speak, or upload a screenshot for instant AI check
            </p>
          </div>
        </Link>

        <Link
          href="/check"
          className="flex min-h-[104px] items-center gap-4 rounded-2xl border-2 border-slate-300 bg-white p-5 text-slate-900 shadow-sm transition hover:bg-slate-50"
        >
          <CheckSquare className="h-10 w-10 shrink-0 text-emerald-700" />
          <div>
            <h2 className="text-xl font-extrabold">
              Quick Reality Check (no typing)
            </h2>
            <p className="mt-1 text-base text-slate-600">
              Answer 6 simple yes/no questions — works even offline
            </p>
          </div>
        </Link>
      </div>

      {/* Privacy Note */}
      <footer className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
        <p>
          🔒 <strong>Privacy-first:</strong> We never store your messages. Aadhaar, PAN, phone, and UPI numbers are hidden before AI analysis.
        </p>
      </footer>
    </main>
  );
}
