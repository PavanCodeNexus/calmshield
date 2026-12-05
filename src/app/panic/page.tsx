"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, PhoneCall, Search, ShieldAlert } from "lucide-react";

export default function PanicPage() {
  const [copied, setCopied] = useState(false);

  const familyMsg =
    "I am getting a call that looks like a digital arrest scam. Please call me right now. Do not send any money.";
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(familyMsg)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(familyMsg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 text-white">
      <div className="mx-auto max-w-xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-base font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Home
        </Link>

        <div className="rounded-2xl border-2 border-red-500 bg-red-950/60 p-6">
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-9 w-9 shrink-0 text-red-400" />
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-red-300">
                Panic Mode
              </p>
              <h1 className="text-2xl font-extrabold">
                Take one slow breath. You are NOT under arrest.
              </h1>
            </div>
          </div>

          <p className="mt-3 text-base text-red-100">
            Indian Police, CBI, and Courts <strong>never</strong> arrest anyone over a video or phone call.
          </p>
        </div>

        {/* 3 Huge Steps */}
        <ol className="mt-6 space-y-4">
          <li className="rounded-2xl bg-white p-5 text-slate-900">
            <span className="text-sm font-extrabold uppercase text-red-700">Step 1</span>
            <p className="mt-1 text-xl font-extrabold">
              Do NOT pay or share OTP / PIN / Aadhaar.
            </p>
          </li>
          <li className="rounded-2xl bg-white p-5 text-slate-900">
            <span className="text-sm font-extrabold uppercase text-red-700">Step 2</span>
            <p className="mt-1 text-xl font-extrabold">
              Hang up / end the video call right now.
            </p>
          </li>
          <li className="rounded-2xl bg-white p-5 text-slate-900">
            <span className="text-sm font-extrabold uppercase text-amber-700">Step 3</span>
            <p className="mt-1 text-xl font-extrabold">
              Call 1930 or alert your family.
            </p>
          </li>
        </ol>

        <div className="mt-6 space-y-3">
          <a
            href="tel:1930"
            className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-4 text-xl font-extrabold text-white hover:bg-red-700"
          >
            <PhoneCall className="h-6 w-6" />
            Call 1930 (Cyber Crime Helpline)
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-4 text-xl font-extrabold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-6 w-6" />
            Alert My Family on WhatsApp
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full py-2 text-center text-sm text-slate-300 underline hover:text-white"
          >
            {copied ? "✓ Family alert message copied!" : "Copy family alert message"}
          </button>

          <Link
            href="/analyze"
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-6 py-3 text-base font-bold text-slate-200 hover:bg-slate-800"
          >
            <Search className="h-5 w-5" />
            Check what they said in Scam Analyzer
          </Link>
        </div>
      </div>
    </main>
  );
}
