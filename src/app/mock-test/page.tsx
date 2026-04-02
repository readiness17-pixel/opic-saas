"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";

function MockTestStartContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const surveyId = searchParams.get("survey_id");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"exam" | "practice">("exam");

  async function handleStart() {
    if (!surveyId) return;
    setLoading(true);

    try {
      const res = await fetch("/api/mock-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ survey_id: surveyId, mode }),
      });

      if (!res.ok) throw new Error("Failed to generate");
      const data = await res.json();
      router.push(`/mock-test/${data.id}`);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  }

  if (!surveyId) {
    return (
      <div className="text-center py-16">
        <p className="text-text-light mb-4">
          배경설문을 먼저 선택해주세요.
        </p>
        <Button onClick={() => router.push("/survey")}>
          배경설문 선택하기
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md text-center py-16">
      <h1 className="text-2xl font-bold mb-2">모의고사 준비</h1>
      <p className="text-text-light mb-8">
        AI가 배경설문에 맞는 15개 질문을 생성합니다.
      </p>

      <div className="flex gap-3 justify-center mb-8">
        <button
          onClick={() => setMode("exam")}
          className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
            mode === "exam"
              ? "border-primary bg-primary/10 text-primary"
              : "border-border text-text-light"
          }`}
        >
          실전 모드 (타이머 있음)
        </button>
        <button
          onClick={() => setMode("practice")}
          className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
            mode === "practice"
              ? "border-primary bg-primary/10 text-primary"
              : "border-border text-text-light"
          }`}
        >
          연습 모드 (시간 무제한)
        </button>
      </div>

      <Button size="lg" onClick={handleStart} disabled={loading}>
        {loading ? "질문 생성 중..." : "모의고사 시작"}
      </Button>
    </div>
  );
}

export default function MockTestPage() {
  return (
    <>
      <Header />
      <main className="px-4">
        <Suspense fallback={<div className="text-center py-16">로딩 중...</div>}>
          <MockTestStartContent />
        </Suspense>
      </main>
    </>
  );
}
