// Design Ref: §FR-04 — 답변 구조 가이드 타입

export interface AnswerStep {
  n: number;
  label: string;
  detail: string;
}

export interface VocabItem {
  eng: string;
  kor: string;
}

export interface GuideQuestion {
  en: string;
  ko: string;
  steps: AnswerStep[];
  vocab: VocabItem[];
  example: string;
}

export interface QuestionGroup {
  label: string;
  items: GuideQuestion[];
}

export interface GuideSection {
  id: string;
  label: string;
  intro: {
    title: string;
    flow: string;
  };
  groups: QuestionGroup[];
}
