// Design Ref: §3.2 — mock_tests, answers 테이블

export interface Question {
  index: number;
  text: string;
  difficulty: "easy" | "medium" | "hard" | "challenge";
  category: string;
}

export interface MockTest {
  id: string;
  survey_id: string;
  questions: Question[];
  question_count: number;
  mode: "exam" | "practice";
  status: "in_progress" | "completed";
  started_at: string;
  completed_at?: string;
}

export interface Answer {
  id: string;
  mock_test_id: string;
  question_index: number;
  audio_url: string;
  transcript: string;
  duration_seconds: number;
  created_at: string;
}
