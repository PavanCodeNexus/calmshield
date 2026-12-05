"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ImagePlus, Loader2, Mic, MicOff, Shield, X } from "lucide-react";
import { redactPII } from "@/lib/redact";
import { DEMO_SCENARIOS } from "@/lib/rules";
import { AnalysisResult, ChannelType } from "@/lib/types";
import { VerdictCard } from "@/components/VerdictCard";

export default function AnalyzePage() {
  const [text, setText] = useState("");
  const [channel, setChannel] = useState<ChannelType>("video_call");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | undefined>(undefined);
  const [imageMimeType, setImageMimeType] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [listening, setListening] = useState(false);
  const [showRedacted, setShowRedacted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const redaction = redactPII(text);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setError("Please choose an image smaller than 4 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setImagePreview(dataUrl);
      const [meta, base64] = dataUrl.split(",");
      const mimeMatch = meta.match(/data:(.*?);base64/);
      setImageMimeType(mimeMatch ? mimeMatch[1] : file.type);
      setImageBase64(base64);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImagePreview(null);
    setImageBase64(undefined);
    setImageMimeType(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Voice input is not supported in this browser. Please type or paste.");
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognition as any)();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setText((prev) => (prev ? `${prev} ${transcript}` : transcript).slice(0, 4000));
      }
    };
    recognition.start();
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!text.trim() && !imageBase64) {
      setError("Please paste what the caller said, or upload a screenshot.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: redaction.redactedText,
          channel,
          imageBase64,
          imageMimeType,
          clientRedactedCount: redaction.count,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not analyze right now.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Try Quick Reality Check (works offline).");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-6">
      <Link
        href="/"
        className="mb-5 inline-flex items-center gap-2 text-base font-semibold text-slate-700 hover:text-slate-900"
      >
        <ArrowLeft className="h-5 w-5" />
        Back to Home
      </Link>

      <h1 className="text-2xl font-extrabold text-slate-900">
        Check a Message, Call, or Notice
      </h1>
      <p className="mt-1 text-base text-slate-600">
        Paste what they said or upload a screenshot. We hide sensitive numbers before checking.
      </p>

      {/* One-Click Demo Scenarios */}
      <div className="mt-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          Quick Demo Examples
        </p>
        <div className="flex flex-wrap gap-2">
          {DEMO_SCENARIOS.map((demo) => (
            <button
              key={demo.id}
              type="button"
              onClick={() => {
                setText(demo.text);
                setChannel(demo.channel);
                setResult(null);
                setError(null);
              }}
              className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {demo.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleAnalyze} className="mt-6 space-y-4">
        {/* Channel Selector */}
        <div>
          <label className="mb-1.5 block text-sm font-bold text-slate-700">
            How did they contact you?
          </label>
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value as ChannelType)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 focus:border-slate-900 focus:outline-none"
          >
            <option value="video_call">Video Call (WhatsApp / Skype)</option>
            <option value="call">Phone Call</option>
            <option value="whatsapp">WhatsApp Message</option>
            <option value="sms">SMS</option>
            <option value="email">Email</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Textarea */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm font-bold text-slate-700">
              What did they say or send?
            </label>
            <span className="text-xs text-slate-500">{text.length}/4000</span>
          </div>
          <textarea
            rows={5}
            maxLength={4000}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Example: 'This is CBI Mumbai. You are under digital arrest. Do not tell anyone and transfer money to our safe account...'"
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
          />

          {/* Voice + Image buttons */}
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleVoiceInput}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {listening ? <MicOff className="h-4 w-4 text-red-600" /> : <Mic className="h-4 w-4" />}
              {listening ? "Listening..." : "Speak"}
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <ImagePlus className="h-4 w-4" />
              Upload Screenshot / Notice
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="relative inline-block rounded-xl border border-slate-300 bg-white p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt="Uploaded notice preview"
              className="max-h-48 rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={clearImage}
              aria-label="Remove image"
              className="absolute -right-2 -top-2 rounded-full bg-slate-900 p-1 text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* PII Redaction Notice */}
        {redaction.count > 0 && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold">
                <Shield className="h-4 w-4" />
                🔒 We hid {redaction.count} sensitive item(s) ({redaction.types.join(", ")}) before analysis.
              </span>
              <button
                type="button"
                onClick={() => setShowRedacted(!showRedacted)}
                className="text-xs font-bold underline"
              >
                {showRedacted ? "Hide preview" : "Preview"}
              </button>
            </div>
            {showRedacted && (
              <p className="mt-2 rounded bg-white p-2 text-xs text-slate-700">
                {redaction.redactedText}
              </p>
            )}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-base font-medium text-red-800">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-lg font-extrabold text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Checking...
            </>
          ) : (
            "Check Now"
          )}
        </button>
      </form>

      {result && (
        <div className="mt-8">
          <VerdictCard result={result} originalText={text} />
        </div>
      )}
    </main>
  );
}
