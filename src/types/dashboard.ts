export interface DashboardStats {
  total_tests: number;
  average_score: number;
  grade_trend: GradeTrendItem[];
  axis_scores: AxisScores;
  topic_performance: TopicPerformance[];
}

export interface GradeTrendItem {
  date: string;
  grade: string;
  score: number;
}

export interface AxisScores {
  pronunciation: number;
  grammar: number;
  content: number;
  fluency: number;
}

export interface TopicPerformance {
  category: string;
  avg_score: number;
  count: number;
}
