"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import QuestionCard from "@/components/guide/QuestionCard";
import { GUIDE_SECTIONS } from "@/data/guide-sections";

const SECTION_ICONS: Record<string, string> = {
  describe: "🏠",
  routine: "🔄",
  experience: "⚡",
  compare: "🔀",
  roleplay: "🎭",
  sudden: "🔥",
};

export default function GuidePage() {
  const [activeSection, setActiveSection] = useState(0);
  const section = GUIDE_SECTIONS[activeSection];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-text">
            OPIc AL 답변 구조 가이드
          </h1>
          <p className="mt-1 text-sm text-text-light">
            100+ 예시 질문 × 답변 흐름 × 핵심 표현 — 클릭하면 답변 구조가
            열려요
          </p>
        </div>

        {/* Section Nav */}
        <nav className="sticky top-14 z-40 -mx-4 px-4 py-2.5 bg-bg border-b border-border mb-5 flex gap-2 flex-wrap">
          {GUIDE_SECTIONS.map((s, i) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveSection(i);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                i === activeSection
                  ? "bg-primary text-white border-primary font-medium"
                  : "bg-white text-text-light border-border hover:border-primary hover:text-text"
              }`}
            >
              {SECTION_ICONS[s.id] || ""} {s.label}
            </button>
          ))}
        </nav>

        {/* Section Intro */}
        <div className="rounded-lg border border-border border-l-4 border-l-primary bg-white p-4 mb-5">
          <h2 className="text-base font-bold text-text mb-1.5">
            {section.intro.title}
          </h2>
          <div className="bg-slate-50 rounded-md px-3 py-2 font-mono text-xs text-emerald-600 leading-relaxed whitespace-pre-line">
            {section.intro.flow}
          </div>
        </div>

        {/* Question Groups */}
        {section.groups.map((group) => (
          <div key={group.label} className="mb-6">
            <h3 className="text-sm font-bold text-amber-600 mb-2.5 pl-0.5">
              {group.label}
            </h3>
            <div className="space-y-2.5">
              {group.items.map((item, i) => (
                <QuestionCard key={item.en} question={item} index={i} />
              ))}
            </div>
          </div>
        ))}
      </main>
    </>
  );
}
