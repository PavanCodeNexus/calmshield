"use client";

import { useState } from "react";
import { scoreRealityCheck } from "@/lib/rules";
import { Navbar } from "@/components/Navbar";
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
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Quick Reality Check (No Typing)
          </h1>
          <p className="mt-1.5 text-base text-slate-400">
            Tap Yes or No for each question. Works even without internet.
          </p>
        </div>

        <div className="space-y-4">
          {QUESTIONS.map((q, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <p className="text-lg font-bold text-white">
                {idx + 1}. {q}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAnswer(idx, true)}
                  className={`min-h-[52px] cursor-pointer rounded-xl border-2 text-lg font-bold transition ${
                    answers[idx] === true
                      ? "border-red-600 bg-red-600 text-white"
                      : "border-slate-700 bg-slate-950 text-slate-200 hover:border-slate-500"
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setAnswer(idx, false)}
                  className={`min-h-[52px] cursor-pointer rounded-xl border-2 text-lg font-bold transition ${
                    answers[idx] === false
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-slate-700 bg-slate-950 text-slate-200 hover:border-slate-500"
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
          className="mt-6 flex min-h-[56px] w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-lg font-extrabold text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          {allAnswered ? "See Result" : "Answer all 6 questions to see result"}
        </button>

        {result && (
          <div className="mt-8">
            <VerdictCard result={result} />
          </div>
        )}
      </main>
    </div>
  );
}
