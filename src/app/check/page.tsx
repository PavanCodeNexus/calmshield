"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { scoreRealityCheck } from "@/lib/rules";
import { VerdictCard } from "@/components/VerdictCard";

const QUESTIONS = [
  "Did they say you are under arrest or being investigated?",
  "Did they ask you to stay on the call/video and not disconnect?",
  "Did they tell you NOT to tell anyone (family or friends)?",
  "Did they ask you to transfer money or share OTP / PIN / Aadhaar?",
  "Did they claim to be Police, CBI, Customs, TRAI, or a Court?",
  "Did they say it is urgent (e.g., within 1 hour or right now)?",
];

export default function RealityCheckPage() {
  const [answers, setAnswers] = useState<Array<boolean | null>>(
    Array(QUESTIONS.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);

  const setAnswer = (idx: number, val: boolean) => {
    const next = [...answers];
    next[idx] = val;
    setAnswers(next);
    setSubmitted(false);
  };

  const allAnswered = answers.every((a) => a !== null);
  const result = submitted
    ? scoreRealityCheck(answers.map((a) => Boolean(a)))
    : null;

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
        Quick Reality Check (No Typing)
      </h1>
      <p className="mt-1 text-base text-slate-600">
        Tap Yes or No for each question. Works even without internet.
      </p>

      <div className="mt-6 space-y-4">
        {QUESTIONS.map((q, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <p className="text-lg font-bold text-slate-900">
              {idx + 1}. {q}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAnswer(idx, true)}
                className={`min-h-[52px] rounded-xl border-2 text-lg font-bold transition ${
                  answers[idx] === true
                    ? "border-red-700 bg-red-700 text-white"
                    : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setAnswer(idx, false)}
                className={`min-h-[52px] rounded-xl border-2 text-lg font-bold transition ${
                  answers[idx] === false
                    ? "border-emerald-700 bg-emerald-700 text-white"
                    : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                }`}
              >
                No
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={!allAnswered}
        onClick={() => setSubmitted(true)}
        className="mt-6 flex min-h-[56px] w-full items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-lg font-extrabold text-white hover:bg-slate-800 disabled:opacity-50"
      >
        {allAnswered ? "See Result" : "Answer all 6 questions to see result"}
      </button>

      {result && (
        <div className="mt-8">
          <VerdictCard result={result} />
        </div>
      )}
    </main>
  );
}
