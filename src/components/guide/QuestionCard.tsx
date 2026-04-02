"use client";

import { useState } from "react";
import type { GuideQuestion } from "@/types/guide";

const STEP_COLORS = [
  "bg-violet-500/20 text-violet-400",
  "bg-blue-500/20 text-blue-400",
  "bg-emerald-500/20 text-emerald-400",
  "bg-amber-500/20 text-amber-400",
  "bg-pink-500/20 text-pink-400",
];

export default function QuestionCard({
  question,
  index,
}: {
  question: GuideQuestion;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-border bg-white overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 flex items-start gap-3 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="shrink-0 mt-0.5 rounded bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary">
          Q{String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex-1 min-w-0">
          <span className="block text-sm font-medium text-text">
            {question.en}
          </span>
          <span className="block text-xs text-text-light mt-0.5">
            {question.ko}
          </span>
        </div>
        <span
          className={`shrink-0 text-text-light text-sm transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-border">
          {/* Answer Flow */}
          <div className="mt-3 space-y-2">
            {question.steps.map((step) => (
              <div key={step.n} className="flex gap-2.5 items-start">
                <div
                  className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                    STEP_COLORS[Math.min(step.n - 1, 4)]
                  }`}
                >
                  {step.n}
                </div>
                <div className="text-sm">
                  <span className="font-semibold text-text">{step.label}</span>
                  {step.detail && (
                    <span className="text-text-light ml-1.5">
                      {step.detail}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Vocab */}
          {question.vocab.length > 0 && (
            <div className="mt-3 rounded-lg bg-slate-50 border border-border p-3">
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-2">
                Key Expressions
              </div>
              <div className="space-y-1">
                {question.vocab.map((v) => (
                  <div key={v.eng} className="flex gap-2 text-sm">
                    <span className="font-mono text-xs text-emerald-600 shrink-0">
                      {v.eng}
                    </span>
                    <span className="text-text-light">{v.kor}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Example */}
          {question.example && (
            <div className="mt-3 border-l-3 border-primary bg-primary/5 rounded-r-lg px-3.5 py-2.5">
              <p className="text-sm italic text-primary-dark leading-relaxed">
                {question.example}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
