"use client";
// Design Ref: §6.1 — useTimer Hook
import { useState, useRef, useCallback } from "react";

interface UseTimerReturn {
  timeLeft: number;
  isRunning: boolean;
  phase: "idle" | "prep" | "answer";
  start: (seconds: number, phase: "prep" | "answer") => void;
  pause: () => void;
  reset: () => void;
}

export default function useTimer(onTimeUp?: () => void): UseTimerReturn {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<"idle" | "prep" | "answer">("idle");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onTimeUpRef = useRef(onTimeUp);
  onTimeUpRef.current = onTimeUp;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(
    (seconds: number, newPhase: "prep" | "answer") => {
      clearTimer();
      setTimeLeft(seconds);
      setPhase(newPhase);
      setIsRunning(true);

      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearTimer();
            setIsRunning(false);
            onTimeUpRef.current?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    },
    [clearTimer]
  );

  const pause = useCallback(() => {
    clearTimer();
    setIsRunning(false);
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setTimeLeft(0);
    setIsRunning(false);
    setPhase("idle");
  }, [clearTimer]);

  return { timeLeft, isRunning, phase, start, pause, reset };
}
