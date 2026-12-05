"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  PhoneCall,
  ShieldAlert,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AnalysisResult } from "@/lib/types";

interface VerdictCardProps {
  result: AnalysisResult;
  originalText?: string;
}

export function VerdictCard({ result, originalText }: VerdictCardProps) {
  const [speaking, setSpeaking] = useState(false);
  const [copiedFamily, setCopiedFamily] = useState(false);

  const isScam = result.riskLevel === "SCAM_LIKELY";
  const isSuspicious = result.riskLevel === "SUSPICIOUS";

  const bannerStyle = isScam
    ? "bg-red-700 text-white border-red-800"
    : isSuspicious
      ? "bg-amber-600 text-white border-amber-700"
      : "bg-emerald-700 text-white border-emerald-800";

  const BadgeIcon = isScam
    ? ShieldAlert
    : isSuspicious
      ? AlertTriangle
      : CheckCircle2;

  const badgeLabel = isScam
    ? "SCAM LIKELY"
    : isSuspicious
      ? "SUSPICIOUS"
      : "NO CLEAR SCAM SIGNS";

  const familyMsg =
    "I am getting a call that looks like a digital arrest scam. Please call me right now. Do not send any money.";
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(familyMsg)}`;

  const handleListen = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const textToRead = `${badgeLabel}. ${result.headline}. ${result.explanation}. ${
      isScam ? "Do not pay. Hang up now and call 1930." : ""
    }`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = "en-IN";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyFamily = async () => {
    try {
      await navigator.clipboard.writeText(familyMsg);
      setCopiedFamily(true);
      setTimeout(() => setCopiedFamily(false), 2500);
    } catch {
      // ignore
    }
  };

  const renderHighlightedText = () => {
    if (!originalText) return null;
    const phrases = result.redFlags
      .map((f) => f.matchedPhrase)
      .filter((p): p is string => Boolean(p && p.trim().length > 0));
    if (phrases.length === 0) return null;

    const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = originalText.split(regex);

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-relaxed text-slate-800">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Highlighted Phrases in Your Text
        </p>
        <p>
          {parts.map((part, idx) => {
            const isMatch = phrases.some(
              (p) => p.toLowerCase() === part.toLowerCase()
            );
            return isMatch ? (
              <mark
                key={idx}
                className="rounded bg-red-200 px-1 py-0.5 font-semibold text-red-950"
              >
                {part}
              </mark>
            ) : (
              <span key={idx}>{part}</span>
            );
          })}
        </p>
      </div>
    );
  };

  const detectedCount = result.stages.filter((s) => s.detected).length;

  return (
    <div className="space-y-6">
      {/* Main Verdict Banner */}
      <div className={`rounded-2xl border-2 p-6 shadow-sm ${bannerStyle}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BadgeIcon className="h-9 w-9 shrink-0" />
            <div>
              <span className="text-sm font-bold uppercase tracking-wider opacity-90">
                {badgeLabel} • Risk Score {result.riskScore}/100
              </span>
              <h2 className="text-2xl font-extrabold leading-tight">
                {result.headline}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleListen}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white"
          >
            {speaking ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            {speaking ? "Stop" : "Listen"}
          </button>
        </div>

        <p className="mt-4 text-lg leading-relaxed text-white/95">
          {result.explanation}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-white/85">
          <span className="rounded-full bg-black/20 px-3 py-1">
            {result.source === "hybrid" ? "AI + Rules Analysis" : "Quick Check Mode (Rules)"}
          </span>
          {result.redactedCount > 0 && (
            <span className="rounded-full bg-black/20 px-3 py-1">
              🔒 {result.redactedCount} sensitive item(s) hidden before analysis
            </span>
          )}
        </div>
      </div>

      {/* Red Flags */}
      {result.redFlags.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-lg font-bold text-slate-900">
            Why this looks suspicious
          </h3>
          <ul className="space-y-3">
            {result.redFlags.map((flag, i) => (
              <li
                key={i}
                className="rounded-xl border border-red-100 bg-red-50/60 p-3.5"
              >
                <p className="font-bold text-red-900">{flag.category}</p>
                <p className="mt-1 text-base text-slate-700">{flag.explanation}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {renderHighlightedText()}

      {/* Scam Stage Tracker + Next-Move Prediction */}
      {detectedCount > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-lg font-bold text-slate-900">
            Scam Stage Tracker
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {result.stages.map((stage) => (
              <div
                key={stage.id}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium ${
                  stage.detected
                    ? "border-red-300 bg-red-50 text-red-900"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    stage.detected ? "bg-red-600" : "bg-slate-300"
                  }`}
                />
                {stage.label}
              </div>
            ))}
          </div>

          {result.nextMovePrediction && (
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-base font-semibold text-amber-950">
              ⚠️ What they will probably do next: {result.nextMovePrediction}
            </div>
          )}
        </div>
      )}

      {/* Do This Now Action Panel */}
      <div className="rounded-2xl border-2 border-slate-900 bg-slate-900 p-6 text-white shadow-sm">
        <h3 className="text-xl font-extrabold">Do This Now</h3>
        <ol className="mt-4 space-y-3 text-base">
          <li className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold">
              1
            </span>
            <span>
              <strong>Do NOT pay</strong> and do NOT share any OTP, UPI PIN, or Aadhaar.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold">
              2
            </span>
            <span>
              <strong>Hang up / end the video call</strong> right now. They cannot arrest you.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-slate-950">
              3
            </span>
            <span>
              <strong>Call 1930</strong> (National Cyber Crime Helpline) or alert your family.
            </span>
          </li>
        </ol>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="tel:1930"
            className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-lg font-bold text-white hover:bg-red-700"
          >
            <PhoneCall className="h-5 w-5" />
            Call 1930 (Helpline)
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-lg font-bold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-5 w-5" />
            Alert Family on WhatsApp
          </a>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
          <button
            type="button"
            onClick={handleCopyFamily}
            className="underline hover:text-white"
          >
            {copiedFamily ? "✓ Family alert message copied!" : "Copy family alert message"}
          </button>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline hover:text-white"
            >
              cybercrime.gov.in <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://sancharsaathi.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline hover:text-white"
            >
              Sanchar Saathi <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-slate-500">
        No tool can promise 100% accuracy. If in doubt, hang up and call <strong>1930</strong>.
      </p>
    </div>
  );
}
