import Link from "next/link";
import {
  Activity,
  AlertOctagon,
  ArrowUpRight,
  CheckSquare,
  Lock,
  PhoneCall,
  Search,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import CelestialOrbHero from "@/components/ui/quantum-grid-hero";
import { ALL_STAGES } from "@/lib/rules";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F1EEE3] text-[#1C241F]">
      <Navbar />

      {/* Interactive Celestial Orb Hero */}
      <CelestialOrbHero>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/panic"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-[#F20B0B] px-6 py-3 text-base font-bold text-white transition hover:bg-[#d10909]"
          >
            <AlertOctagon className="h-5 w-5" />
            Someone Is Calling Me Now
          </Link>
          <Link
            href="/analyze"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-[#F1EEE3]/30 bg-[#4B5A50] px-6 py-3 text-base font-bold text-[#F1EEE3] transition hover:bg-[#3A463E]"
          >
            <Search className="h-5 w-5" />
            Analyze Message / Screenshot
          </Link>
        </div>
      </CelestialOrbHero>

      {/* Dashboard Command Center */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-[#1C241F]">
              Protection Dashboard
            </h2>
            <p className="text-sm text-[#4B5A50]">
              Instant tools for panicked users — no login, zero data stored.
            </p>
          </div>
          <a
            href="tel:1930"
            className="inline-flex items-center gap-2 rounded-lg border border-[#F20B0B]/30 bg-[#F20B0B]/10 px-4 py-2 text-sm font-bold text-[#F20B0B] transition hover:bg-[#F20B0B]/20"
          >
            <PhoneCall className="h-4 w-4" />
            National Cyber Helpline: 1930
          </a>
        </div>

        {/* Top Metric Strip */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#4B5A50]/20 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-[#4B5A50]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Detection Engine
              </span>
              <Activity className="h-4 w-4 text-[#4B5A50]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1C241F]">Hybrid AI + Rules</p>
            <p className="mt-1 text-xs text-[#4B5A50]">
              Gemini Flash + instant offline rule fallback
            </p>
          </div>

          <div className="rounded-2xl border border-[#4B5A50]/20 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-[#4B5A50]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Privacy Shield
              </span>
              <Lock className="h-4 w-4 text-[#4B5A50]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1C241F]">Auto-Redaction</p>
            <p className="mt-1 text-xs text-[#4B5A50]">
              Masks Aadhaar, PAN, phone, UPI &amp; OTPs
            </p>
          </div>

          <div className="rounded-2xl border border-[#4B5A50]/20 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-[#4B5A50]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Offline Mode
              </span>
              <CheckSquare className="h-4 w-4 text-[#4B5A50]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1C241F]">6-Tap Check</p>
            <p className="mt-1 text-xs text-[#4B5A50]">
              Works without internet or typing
            </p>
          </div>
        </div>

        {/* Main Dashboard Modules */}
        <div className="grid gap-5 md:grid-cols-3">
          <Link
            href="/panic"
            className="group flex flex-col justify-between rounded-2xl border-2 border-[#F20B0B] bg-[#F20B0B] p-6 text-white transition hover:bg-[#d10909]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-white/15 p-2.5 text-white">
                  <AlertOctagon className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-white/80 transition group-hover:text-white" />
              </div>
              <h3 className="mt-4 text-xl font-bold">Panic Mode</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                Full-screen calm steps when a scammer is pressuring you on a call. Includes 1-tap WhatsApp family alert.
              </p>
            </div>
            <span className="mt-6 text-sm font-bold text-white">
              Open Panic Mode →
            </span>
          </Link>

          <Link
            href="/analyze"
            className="group flex flex-col justify-between rounded-2xl border-2 border-[#4B5A50] bg-[#4B5A50] p-6 text-[#F1EEE3] transition hover:bg-[#3A463E]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#F1EEE3]/15 p-2.5 text-[#F1EEE3]">
                  <Search className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#F1EEE3]/80 transition group-hover:text-[#F1EEE3]" />
              </div>
              <h3 className="mt-4 text-xl font-bold">AI Scam Analyzer</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F1EEE3]/85">
                Paste a message, speak, or upload a fake warrant screenshot. Highlights red flags and predicts their next move.
              </p>
            </div>
            <span className="mt-6 text-sm font-bold text-[#F1EEE3]">
              Launch Analyzer →
            </span>
          </Link>

          <Link
            href="/check"
            className="group flex flex-col justify-between rounded-2xl border-2 border-[#4B5A50]/30 bg-white p-6 text-[#1C241F] transition hover:border-[#4B5A50]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#4B5A50]/10 p-2.5 text-[#4B5A50]">
                  <CheckSquare className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#4B5A50] transition group-hover:text-[#1C241F]" />
              </div>
              <h3 className="mt-4 text-xl font-bold">Quick Reality Check</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5A50]">
                6 simple Yes/No taps for elderly parents or first-time smartphone users. No typing required.
              </p>
            </div>
            <span className="mt-6 text-sm font-bold text-[#4B5A50]">
              Start 6-Tap Check →
            </span>
          </Link>
        </div>

        {/* 6-Stage Digital Arrest Radar */}
        <div className="mt-8 rounded-2xl border border-[#4B5A50]/20 bg-white p-6 shadow-sm">
          <h3 className="text-base font-bold text-[#1C241F]">
            6-Stage Digital Arrest Script We Detect
          </h3>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="rounded-xl border border-[#4B5A50]/15 bg-[#F1EEE3] px-3.5 py-2.5 text-sm font-medium text-[#1C241F]"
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
