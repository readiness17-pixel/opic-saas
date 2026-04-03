"use client";
// 모의고사 진행 UI — API 호출 없이 데모 질문 + 타이머 + 녹음

import { useState, useCallback, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import useRecorder from "@/hooks/useRecorder";
import useTimer from "@/hooks/useTimer";
import useTTS from "@/hooks/useTTS";
import Button from "@/components/ui/Button";
import type { Question } from "@/types/mock-test";

// 데모 질문 15개 (실제 OPIc 구조: 5easy-4medium-5hard-1challenge)
const DEMO_QUESTIONS: Question[] = [
  { index: 1, text: "Let's start the interview. Tell me a little bit about yourself.", difficulty: "easy", category: "자기소개" },
  { index: 2, text: "Where do you currently live? Can you describe your home?", difficulty: "easy", category: "거주지" },
  { index: 3, text: "What do you usually do after work or school?", difficulty: "easy", category: "일상" },
  { index: 4, text: "Tell me about your favorite type of music. Why do you like it?", difficulty: "easy", category: "음악" },
  { index: 5, text: "Do you like to exercise? What kind of exercise do you do?", difficulty: "easy", category: "운동" },
  { index: 6, text: "Describe a typical day at your workplace or school.", difficulty: "medium", category: "직장" },
  { index: 7, text: "What do you usually do when you go to a cafe?", difficulty: "medium", category: "카페" },
  { index: 8, text: "Tell me about a movie or TV show you've watched recently.", difficulty: "medium", category: "영화" },
  { index: 9, text: "How do you usually prepare for a trip?", difficulty: "medium", category: "여행" },
  { index: 10, text: "Describe your favorite travel destination in detail.", difficulty: "hard", category: "여행" },
  { index: 11, text: "Tell me about the most memorable trip you've ever taken. What happened?", difficulty: "hard", category: "여행" },
  { index: 12, text: "How has technology changed the way people live compared to the past?", difficulty: "hard", category: "기술" },
  { index: 13, text: "Have you ever had a problem while traveling? How did you deal with it?", difficulty: "hard", category: "여행" },
  { index: 14, text: "How have shopping habits in your country changed over the years?", difficulty: "hard", category: "쇼핑" },
  { index: 15, text: "I'd like to give you a situation. You want to join a gym. Call the gym and ask 3-4 questions.", difficulty: "challenge", category: "롤플레이" },
];

const PREP_TIME = 20;
const ANSWER_TIME = 120;

function MockTestSession() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categories = searchParams.get("categories")?.split(",") || [];

  const [questions] = useState<Question[]>(DEMO_QUESTIONS);
  const [currentQ, setCurrentQ] = useState(0);
  const [stage, setStage] = useState<"ready" | "prep" | "recording" | "done">("ready");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const recorder = useRecorder();
  const tts = useTTS();

  const handleTimeUp = useCallback(() => {
    if (stage === "prep") {
      setStage("recording");
    } else if (stage === "recording") {
      recorder.stopRecording();
      setStage("done");
    }
  }, [stage, recorder]);

  const timer = useTimer(handleTimeUp);

  const question = questions[currentQ];
  const totalQ = questions.length;
  const progress = ((currentQ + 1) / totalQ) * 100;

  // prep 끝나면 자동 녹음 시작
  useEffect(() => {
    if (stage === "recording" && !recorder.isRecording) {
      recorder.startRecording();
      timer.start(ANSWER_TIME, "answer");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  function startQuestion() {
    tts.speak(question.text);
    setStage("prep");
    timer.start(PREP_TIME, "prep");
  }

  function skipPrep() {
    timer.reset();
    tts.stop();
    setStage("recording");
    recorder.startRecording();
    timer.start(ANSWER_TIME, "answer");
  }

  function submitAnswer() {
    recorder.stopRecording();
    timer.reset();
    setStage("done");
  }

  function nextQuestion() {
    recorder.resetRecording();
    if (currentQ + 1 < totalQ) {
      setCurrentQ(currentQ + 1);
      setStage("ready");
    } else {
      finishTest();
    }
  }

  function finishTest() {
    setIsSubmitting(true);
    router.push("/result/demo");
  }

  function formatTime(s: number) {
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Bar */}
      <div className="border-b border-border px-4 py-3">
        <div className="mx-auto max-w-2xl flex items-center justify-between">
          <span className="font-bold text-primary">OPIc Mock Test</span>
          <span className="text-sm text-text-light">
            Question {currentQ + 1} of {totalQ}
          </span>
        </div>
        <div className="mx-auto max-w-2xl mt-2">
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        {categories.length > 0 && (
          <div className="mx-auto max-w-2xl mt-1.5 flex gap-1.5 flex-wrap">
            {categories.map((c) => (
              <span key={c} className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                {c}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          {/* Question */}
          <div className="text-center mb-8">
            <button
              onClick={() => tts.speak(question.text)}
              className="mb-3 text-2xl hover:scale-110 transition-transform"
              title="질문 재생"
            >
              {tts.isSpeaking ? "🔊" : "🔈"}
            </button>
            <p className="text-lg font-medium text-text leading-relaxed">
              {question.text}
            </p>
            <span className="mt-2 inline-block text-xs text-text-light bg-slate-100 px-2 py-0.5 rounded">
              {question.category} · {question.difficulty}
            </span>
          </div>

          {/* Timer + Recording */}
          <div className="flex flex-col items-center gap-4">
            {stage === "ready" && (
              <Button size="lg" onClick={startQuestion}>
                질문 듣기 &amp; 시작
              </Button>
            )}

            {stage === "prep" && (
              <div className="text-center">
                <div className="text-4xl font-mono font-bold text-amber-500 mb-2">
                  {formatTime(timer.timeLeft)}
                </div>
                <p className="text-sm text-text-light mb-4">
                  준비 시간 — 답변을 구상하세요
                </p>
                <Button variant="outline" onClick={skipPrep}>
                  바로 답변하기
                </Button>
              </div>
            )}

            {stage === "recording" && (
              <div className="text-center">
                <div className="text-4xl font-mono font-bold text-error mb-2">
                  {formatTime(timer.timeLeft)}
                </div>
                <div className="flex items-center gap-2 mb-4 justify-center">
                  <span className="w-3 h-3 bg-error rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-error">
                    Recording... ({formatTime(recorder.duration)})
                  </span>
                </div>
                <Button onClick={submitAnswer}>답변 제출</Button>
              </div>
            )}

            {stage === "done" && (
              <div className="text-center">
                <div className="text-3xl mb-2">✅</div>
                <p className="text-sm text-text-light mb-1">
                  답변 시간: {formatTime(recorder.duration)}
                </p>
                {recorder.audioBlob && (
                  <audio
                    src={URL.createObjectURL(recorder.audioBlob)}
                    controls
                    className="mb-4 mx-auto"
                  />
                )}
                <Button size="lg" onClick={nextQuestion} disabled={isSubmitting}>
                  {currentQ + 1 < totalQ
                    ? `다음 질문 (${currentQ + 2}/${totalQ})`
                    : isSubmitting
                    ? "제출 중..."
                    : "모의고사 완료"}
                </Button>
              </div>
            )}

            {recorder.error && (
              <p className="text-sm text-error mt-2">{recorder.error}</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-border px-4 py-2 text-center text-xs text-text-light">
        준비: {PREP_TIME}초 → 답변: 최대 {ANSWER_TIME / 60}분
      </div>
    </div>
  );
}

export default function MockTestSessionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">로딩 중...</div>}>
      <MockTestSession />
    </Suspense>
  );
}
