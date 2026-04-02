// Design Ref: §3.2 — surveys 테이블 + 배경설문 타입

export interface SurveyCategory {
  name: string;
  items: string[];
}

export interface SurveySelection {
  categories: SurveyCategory[];
  difficulty: string;
}

export interface Survey {
  id: string;
  categories: SurveyCategory[];
  difficulty: string;
  created_at: string;
}

export interface CategoryConfig {
  name: string;
  icon: string;
  description: string;
  subItems: string[];
}
