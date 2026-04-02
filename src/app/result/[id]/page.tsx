"use client";
// Design Ref: §7.3 — 피드백 결과 UI

import { useParams } from "next/navigation";
import Header from "@/components/layout/Header";
import Link from "next/link";
import Button from "@/components/ui/Button";

// 데모 피드백 데이터 (API 연동 전)
const DEMO_RESULT = {
  predicted_grade: "IH",
  average_score: 32,
  questions: [
    {
      index: 1,
      text: "Tell me a little bit about yourself.",
      transcript:
        "Hi, my name is Minji. I work at a tech company in Seoul. I've been there for about two years now. In my free time, I like to watch movies and go to cafes.",
      feedback: {
        pronunciation_score: 8,
        grammar_score: 8,
        content_score: 7,
        fluency_score: 8,
        total_score: 31,
        predicted_grade: "IH",
        feedback_detail: {
          pronunciation: "발음이 전반적으로 명확하고 자연스럽습니다. 강세와 인토네이션도 적절합니다.",
          grammar: "문법적 오류 없이 깔끔한 문장을 구사했습니다. 다양한 시제를 활용하면 더 좋습니다.",
          content:
            "자기소개의 기본 요소를 잘 포함했지만, 좀 더 구체적인 예시나 개인적인 이야기를 추가하면 AL 수준에 근접합니다.",
          fluency: "자연스러운 속도로 답변했으며 불필요한 멈춤이 거의 없었습니다.",
        },
        suggestions: [
          {
            original: "I like to watch movies",
            improved: "I'm a huge fan of thriller movies — there's something about the suspense that really draws me in",
            reason: "단순 나열 대신 구체적 취향과 이유를 함께 말하면 IH→AL로 향상",
          },
          {
            original: "I work at a tech company",
            improved: "I work at a small AI startup called Speechlog, where I'm in charge of data analysis",
            reason: "회사명과 구체적 역할을 언급하면 답변의 깊이가 올라감",
          },
        ],
      },
    },
    {
      index: 2,
      text: "Where do you currently live? Can you describe your home?",
      transcript:
        "I live in a two bedroom apartment in Guro area. It's on the 12th floor so the view is pretty nice. I like the living room the most because it gets a lot of natural light.",
      feedback: {
        pronunciation_score: 8,
        grammar_score: 7,
        content_score: 9,
        fluency_score: 8,
        total_score: 32,
        predicted_grade: "IH",
        feedback_detail: {
          pronunciation: "발음이 깨끗하고 알아듣기 쉽습니다.",
          grammar: "'two bedroom' → 'two-bedroom' (복합형용사 하이픈). 전반적으로 양호합니다.",
          content: "위치, 층수, 좋아하는 공간, 이유까지 구체적으로 잘 묘사했습니다. 분위기 묘사를 추가하면 완벽합니다.",
          fluency: "매끄럽게 답변을 이어갔으며 연결어 사용이 자연스럽습니다.",
        },
        suggestions: [
          {
            original: "the view is pretty nice",
            improved: "the view is absolutely stunning — especially in the morning when the sunlight fills the room",
            reason: "감각적 묘사를 추가하면 AL 수준의 표현력",
          },
        ],
      },
    },
  ],
};

export default function ResultPage() {
  const params = useParams();
  const _testId = params.id as string;
  const result = DEMO_RESULT;

  const gradeColor: Record<string, string> = {
    NH: "text-red-500",
    NM: "text-red-400",
    IL: "text-orange-500",
    IM1: "text-amber-500",
    IM2: "text-amber-400",
    IM3: "text-yellow-500",
    IH: "text-emerald-500",
    AL: "text-blue-500",
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">AI 피드백 리포트</h1>

        {/* Overview */}
        <div className="rounded-lg border border-border bg-white p-6 mb-6 flex items-center gap-8">
          <div className="grid grid-cols-2 gap-3 text-center">
            {(["pronunciation", "grammar", "content", "fluency"] as const).map(
              (axis) => {
                const avg = Math.round(
                  result.questions.reduce(
                    (sum, q) => sum + q.feedback[`${axis}_score`],
                    0
                  ) / result.questions.length
                );
                const labels = {
                  pronunciation: "발음",
                  grammar: "문법",
                  content: "내용",
                  fluency: "유창성",
                };
                return (
                  <div
                    key={axis}
                    className="rounded-lg bg-slate-50 p-3 min-w-[80px]"
                  >
                    <div className="text-2xl font-bold text-primary">{avg}</div>
                    <div className="text-xs text-text-light">
                      {labels[axis]}
                    </div>
                  </div>
                );
              }
            )}
          </div>

          <div className="flex-1 text-center">
            <div className="text-sm text-text-light mb-1">예상 등급</div>
            <div
              className={`text-5xl font-black ${
                gradeColor[result.predicted_grade] || "text-text"
              }`}
            >
              {result.predicted_grade}
            </div>
            <div className="text-sm text-text-light mt-1">
              총점: {result.average_score}/40
            </div>
          </div>
        </div>

        {/* Question-by-question feedback */}
        <div className="space-y-4">
          {result.questions.map((q) => (
            <div
              key={q.index}
              className="rounded-lg border border-border bg-white overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded mr-2">
                    Q{String(q.index).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium">{q.text}</span>
                </div>
                <span className="text-sm font-bold text-primary">
                  {q.feedback.total_score}/40
                </span>
              </div>

              <div className="px-4 py-3">
                <div className="mb-3">
                  <div className="text-xs font-bold text-text-light uppercase mb-1">
                    Your Answer
                  </div>
                  <p className="text-sm text-text bg-slate-50 rounded p-2">
                    {q.transcript}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  {(
                    [
                      ["pronunciation", "발음", q.feedback.pronunciation_score],
                      ["grammar", "문법", q.feedback.grammar_score],
                      ["content", "내용", q.feedback.content_score],
                      ["fluency", "유창성", q.feedback.fluency_score],
                    ] as const
                  ).map(([key, label, score]) => (
                    <div key={key} className="text-sm">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-text-light">{label}</span>
                        <span className="font-bold text-primary">
                          {score}/10
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(score as number) * 10}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 mb-3">
                  {Object.entries(q.feedback.feedback_detail).map(
                    ([key, text]) => (
                      <p key={key} className="text-xs text-text-light">
                        {text}
                      </p>
                    )
                  )}
                </div>

                {q.feedback.suggestions.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-amber-600 uppercase">
                      개선 제안
                    </div>
                    {q.feedback.suggestions.map((s, i) => (
                      <div
                        key={i}
                        className="bg-amber-50 border border-amber-200 rounded p-2 text-xs"
                      >
                        <div className="text-error line-through">
                          {s.original}
                        </div>
                        <div className="text-emerald-600 font-medium mt-0.5">
                          → {s.improved}
                        </div>
                        <div className="text-text-light mt-0.5">{s.reason}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center mt-8">
          <Link href="/survey">
            <Button>새 모의고사</Button>
          </Link>
          <Link href="/guide">
            <Button variant="outline">학습 가이드</Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline">대시보드</Button>
          </Link>
        </div>
      </main>
    </>
  );
}