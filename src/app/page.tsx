import Link from "next/link";
import {
  Activity,
  AlertOctagon,
  ArrowUpRight,
  CheckSquare,
  Lock,
  PhoneCall,
  Search,
  ShieldCheck,
} from "lucide-react";
import CelestialOrbHero from "@/components/ui/quantum-grid-hero";
import { ALL_STAGES } from "@/lib/rules";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Dashboard Navbar */}
      <nav className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              CalmShield
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/analyze"
              className="hidden rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white sm:inline-block"
            >
              Analyzer
            </Link>
            <Link
              href="/check"
              className="hidden rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white sm:inline-block"
            >
              Reality Check
            </Link>
            <Link
              href="/panic"
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-sm font-bold text-white transition hover:bg-red-700"
            >
              <PhoneCall className="h-4 w-4" />
              Panic Mode
            </Link>
          </div>
        </div>
      </nav>

      {/* Interactive Celestial Orb Hero */}
      <CelestialOrbHero>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/panic"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-base font-bold text-white transition hover:bg-red-700"
          >
            <AlertOctagon className="h-5 w-5" />
            Someone Is Calling Me Now
          </Link>
          <Link
            href="/analyze"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-base font-bold text-white transition hover:bg-slate-800"
          >
            <Search className="h-5 w-5 text-blue-400" />
            Analyze Message / Screenshot
          </Link>
        </div>
      </CelestialOrbHero>

      {/* Dashboard Command Center */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Protection Dashboard
            </h2>
            <p className="text-sm text-slate-400">
              Instant tools for panicked users — no login, zero data stored.
            </p>
          </div>
          <a
            href="tel:1930"
            className="inline-flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-2 text-sm font-bold text-red-300 transition hover:bg-red-900/60"
          >
            <PhoneCall className="h-4 w-4" />
            National Cyber Helpline: 1930
          </a>
        </div>

        {/* Top Metric Strip */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Detection Engine
              </span>
              <Activity className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-white">Hybrid AI + Rules</p>
            <p className="mt-1 text-xs text-slate-400">
              Gemini Flash + instant offline rule fallback
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Privacy Shield
              </span>
              <Lock className="h-4 w-4 text-blue-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-white">Auto-Redaction</p>
            <p className="mt-1 text-xs text-slate-400">
              Masks Aadhaar, PAN, phone, UPI &amp; OTPs
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Offline Mode
              </span>
              <CheckSquare className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-white">6-Tap Check</p>
            <p className="mt-1 text-xs text-slate-400">
              Works without internet or typing
            </p>
          </div>
        </div>

        {/* Main Dashboard Modules */}
        <div className="grid gap-5 md:grid-cols-3">
          <Link
            href="/panic"
            className="group flex flex-col justify-between rounded-2xl border border-red-500/30 bg-gradient-to-b from-red-950/50 to-slate-900 p-6 transition hover:border-red-500"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-red-600/20 p-2.5 text-red-400">
                  <AlertOctagon className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-white" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">Panic Mode</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Full-screen calm steps when a scammer is pressuring you on a call. Includes 1-tap WhatsApp family alert.
              </p>
            </div>
            <span className="mt-6 text-sm font-bold text-red-400">
              Open Panic Mode →
            </span>
          </Link>

          <Link
            href="/analyze"
            className="group flex flex-col justify-between rounded-2xl border border-blue-500/30 bg-gradient-to-b from-blue-950/40 to-slate-900 p-6 transition hover:border-blue-500"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-blue-600/20 p-2.5 text-blue-400">
                  <Search className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-white" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                AI Scam Analyzer
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Paste a message, speak, or upload a fake warrant screenshot. Highlights red flags and predicts their next move.
              </p>
            </div>
            <span className="mt-6 text-sm font-bold text-blue-400">
              Launch Analyzer →
            </span>
          </Link>

          <Link
            href="/check"
            className="group flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-950/30 to-slate-900 p-6 transition hover:border-emerald-500"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-emerald-600/20 p-2.5 text-emerald-400">
                  <CheckSquare className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-white" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                Quick Reality Check
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                6 simple Yes/No taps for elderly parents or first-time smartphone users. No typing required.
              </p>
            </div>
            <span className="mt-6 text-sm font-bold text-emerald-400">
              Start 6-Tap Check →
            </span>
          </Link>
        </div>

        {/* 6-Stage Digital Arrest Radar */}
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <h3 className="text-base font-bold text-white">
            6-Stage Digital Arrest Script We Detect
          </h3>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-300"
              >
                {stage.label}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
