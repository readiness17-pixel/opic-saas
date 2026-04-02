"use client";
// Design Ref: §6.2, §7.2 — 모의고사 진행 UI (질문 + 녹음 + 타이머)

import { useState, useCallback, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import useRecorder from "@/hooks/useRecorder";
import useTimer from "@/hooks/useTimer";
import useTTS from "@/hooks/useTTS";
import Button from "@/components/ui/Button";
import type { Question } from "@/types/mock-test";

// 데모용 질문 (API 미연동 시 폴백)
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

interface AnswerRecord {
  questionIndex: number;
  audioBlob: Blob;
  duration: number;
}

export default function MockTestSessionPage() {
  const params = useParams();
  const router = useRouter();
  const testId = params.id as string;

  const [questions, setQuestions] = useState<Question[]>(DEMO_QUESTIONS);
  const [currentQ, setCurrentQ] = useState(0);
  const [stage, setStage] = useState<"ready" | "prep" | "recording" | "done">("ready");
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const recorder = useRecorder();
  const tts = useTTS();

  const handleTimeUp = useCallback(() => {
    if (stage === "prep") {
      setStage("recording");
      recorder.startRecording();
    } else if (stage === "recording") {
      recorder.stopRecording();
    }
  }, [stage, recorder]);

  const timer = useTimer(handleTimeUp);

  const question = questions[currentQ];
  const totalQ = questions.length;
  const progress = ((currentQ + 1) / totalQ) * 100;

  // 질문 시작
  function startQuestion() {
    tts.speak(question.text);
    setStage("prep");
    timer.start(PREP_TIME, "prep");
  }

  // 준비 시간 스킵 → 바로 녹음
  function skipPrep() {
    timer.reset();
    tts.stop();
    setStage("recording");
    recorder.startRecording();
    timer.start(ANSWER_TIME, "answer");
  }

  // 녹음 시작 (prep 끝난 후)
  useEffect(() => {
    if (stage === "recording" && !recorder.isRecording) {
      recorder.startRecording();
      timer.start(ANSWER_TIME, "answer");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  // 답변 제출
  function submitAnswer() {
    recorder.stopRecording();
    timer.reset();
    setStage("done");
  }

  // 녹음 완료 후 답변 저장 + 다음 질문
  useEffect(() => {
    if (stage === "done" && recorder.audioBlob) {
      setAnswers((prev) => [
        ...prev,
        {
          questionIndex: question.index,
          audioBlob: recorder.audioBlob!,
          duration: recorder.duration,
        },
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, recorder.audioBlob]);

  function nextQuestion() {
    recorder.resetRecording();
    if (currentQ + 1 < totalQ) {
      setCurrentQ(currentQ + 1);
      setStage("ready");
    } else {
      finishTest();
    }
  }

  async function finishTest() {
    setIsSubmitting(true);
    // TODO: 실제로는 각 답변을 /api/answer/upload + /api/answer/[id]/feedback 로 전송
    // 지금은 결과 페이지로 이동
    router.push(`/result/${testId}`);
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
        {/* Progress Bar */}
        <div className="mx-auto max-w-2xl mt-2">
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          {/* Question Text */}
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

          {/* Timer + Recording Area */}
          <div className="flex flex-col items-center gap-4">
            {stage === "ready" && (
              <Button size="lg" onClick={startQuestion}>
                질문 듣기 & 시작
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

      {/* Bottom Info */}
      <div className="border-t border-border px-4 py-2 text-center text-xs text-text-light">
        준비: {PREP_TIME}초 → 답변: 최대 {ANSWER_TIME / 60}분
      </div>
    </div>
  );
}
