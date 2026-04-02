"use client";

import Header from "@/components/layout/Header";
import Link from "next/link";
import Button from "@/components/ui/Button";

// 데모 대시보드 데이터
const DEMO_STATS = {
  total_tests: 8,
  average_score: 30,
  predicted_grade: "IM3",
  recent_tests: [
    { date: "2026-03-28", grade: "IM2", score: 27 },
    { date: "2026-03-30", grade: "IM3", score: 29 },
    { date: "2026-04-01", grade: "IM3", score: 30 },
    { date: "2026-04-02", grade: "IH", score: 32 },
  ],
  axis_avg: { pronunciation: 7.5, grammar: 7.2, content: 7.8, fluency: 7.5 },
  topic_stats: [
    { category: "여행", avg: 8.2, count: 5 },
    { category: "직장", avg: 7.5, count: 4 },
    { category: "영화", avg: 7.8, count: 3 },
    { category: "음악", avg: 6.8, count: 2 },
    { category: "기술", avg: 7.0, count: 3 },
    { category: "건강", avg: 6.5, count: 1 },
  ],
};

export default function DashboardPage() {
  const stats = DEMO_STATS;

  const gradeColor: Record<string, string> = {
    IM2: "text-amber-400",
    IM3: "text-yellow-500",
    IH: "text-emerald-500",
    AL: "text-blue-500",
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">학습 대시보드</h1>
          <Link href="/survey">
            <Button size="sm">새 모의고사</Button>
          </Link>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="rounded-lg border border-border bg-white p-4 text-center">
            <div className="text-3xl font-bold text-primary">
              {stats.total_tests}
            </div>
            <div className="text-xs text-text-light mt-1">총 모의고사</div>
          </div>
          <div className="rounded-lg border border-border bg-white p-4 text-center">
            <div className="text-3xl font-bold text-amber-500">
              {stats.average_score}
            </div>
            <div className="text-xs text-text-light mt-1">평균 점수 /40</div>
          </div>
          <div className="rounded-lg border border-border bg-white p-4 text-center">
            <div
              className={`text-3xl font-bold ${
                gradeColor[stats.predicted_grade] || "text-text"
              }`}
            >
              {stats.predicted_grade}
            </div>
            <div className="text-xs text-text-light mt-1">최근 등급</div>
          </div>
        </div>

        {/* Grade Trend */}
        <div className="rounded-lg border border-border bg-white p-4 mb-6">
          <h2 className="text-sm font-bold mb-3">등급 추이</h2>
          <div className="flex items-end gap-3 h-32">
            {stats.recent_tests.map((t, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span
                  className={`text-xs font-bold ${
                    gradeColor[t.grade] || "text-text"
                  }`}
                >
                  {t.grade}
                </span>
                <div
                  className="w-full bg-primary/20 rounded-t"
                  style={{
                    height: `${(t.score / 40) * 100}%`,
                    minHeight: "20px",
                  }}
                >
                  <div
                    className="w-full bg-primary rounded-t h-full transition-all"
                    style={{ opacity: 0.4 + (i / stats.recent_tests.length) * 0.6 }}
                  />
                </div>
                <span className="text-[10px] text-text-light">
                  {t.date.slice(5)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Axis Average */}
        <div className="rounded-lg border border-border bg-white p-4 mb-6">
          <h2 className="text-sm font-bold mb-3">4축 평균 점수</h2>
          <div className="space-y-3">
            {(
              [
                ["발음", stats.axis_avg.pronunciation],
                ["문법", stats.axis_avg.grammar],
                ["내용", stats.axis_avg.content],
                ["유창성", stats.axis_avg.fluency],
              ] as const
            ).map(([label, score]) => (
              <div key={label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-text-light">{label}</span>
                  <span className="font-bold text-primary">
                    {score.toFixed(1)}/10
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${score * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Topic Performance */}
        <div className="rounded-lg border border-border bg-white p-4">
          <h2 className="text-sm font-bold mb-3">주제별 성과</h2>
          <div className="grid grid-cols-2 gap-2">
            {stats.topic_stats
              .sort((a, b) => b.avg - a.avg)
              .map((t) => (
                <div
                  key={t.category}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
                >
                  <div>
                    <span className="text-sm font-medium">{t.category}</span>
                    <span className="text-xs text-text-light ml-1.5">
                      ({t.count}회)
                    </span>
                  </div>
                  <span
                    className={`text-sm font-bold ${
                      t.avg >= 8
                        ? "text-emerald-500"
                        : t.avg >= 7
                        ? "text-amber-500"
                        : "text-error"
                    }`}
                  >
                    {t.avg.toFixed(1)}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </main>
    </>
  );
}
