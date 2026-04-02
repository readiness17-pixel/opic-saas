// Design Ref: §3.2 — feedbacks 테이블

export interface Feedback {
  id: string;
  answer_id: string;
  pronunciation_score: number;
  grammar_score: number;
  content_score: number;
  fluency_score: number;
  total_score: number;
  predicted_grade: string;
  feedback_detail: {
    pronunciation: string;
    grammar: string;
    content: string;
    fluency: string;
  };
  suggestions: Suggestion[];
  created_at: string;
}

export interface Suggestion {
  original: string;
  improved: string;
  reason: string;
}

export interface MockTestResult {
  mock_test_id: string;
  questions: Array<{
    index: number;
    text: string;
    transcript: string;
    feedback: Feedback;
  }>;
  average_score: number;
  predicted_grade: string;
}
