// Design Ref: §5.1 — OPIc 배경설문 12개 카테고리
import type { CategoryConfig } from "@/types/survey";

export const OPIC_CATEGORIES: CategoryConfig[] = [
  {
    name: "직장/학교",
    icon: "💼",
    description: "현재 직장이나 학교 생활",
    subItems: ["직장 생활", "학교 생활", "프로젝트/과제", "동료/친구 관계"],
  },
  {
    name: "거주지",
    icon: "🏠",
    description: "거주 환경과 동네",
    subItems: ["아파트/주택", "동네 환경", "이웃", "인테리어"],
  },
  {
    name: "취미",
    icon: "🎨",
    description: "여가 시간에 즐기는 활동",
    subItems: ["그림 그리기", "사진 촬영", "악기 연주", "게임", "수집"],
  },
  {
    name: "여가활동",
    icon: "🎭",
    description: "휴일이나 퇴근 후 활동",
    subItems: ["카페 가기", "공원 산책", "쇼핑", "전시/공연 관람"],
  },
  {
    name: "스포츠",
    icon: "⚽",
    description: "운동과 스포츠 활동",
    subItems: ["축구/농구", "수영", "헬스/요가", "러닝/마라톤", "등산"],
  },
  {
    name: "음악",
    icon: "🎵",
    description: "음악 감상과 활동",
    subItems: ["K-pop", "팝/록", "클래식", "콘서트/페스티벌", "노래방"],
  },
  {
    name: "영화/드라마",
    icon: "🎬",
    description: "영화와 드라마 시청",
    subItems: ["극장 관람", "넷플릭스/OTT", "좋아하는 장르", "최근 본 작품"],
  },
  {
    name: "독서",
    icon: "📚",
    description: "책 읽기와 독서 습관",
    subItems: ["소설", "자기개발서", "전문서적", "전자책/오디오북"],
  },
  {
    name: "요리",
    icon: "🍳",
    description: "요리와 음식 관련",
    subItems: ["집에서 요리", "외식", "한국 음식", "외국 음식", "베이킹"],
  },
  {
    name: "여행",
    icon: "✈️",
    description: "국내외 여행 경험",
    subItems: ["해외여행", "국내여행", "배낭여행", "호텔/숙소", "여행 계획"],
  },
  {
    name: "기술/인터넷",
    icon: "💻",
    description: "기술과 인터넷 사용",
    subItems: ["스마트폰", "SNS", "온라인 쇼핑", "새로운 기술"],
  },
  {
    name: "건강",
    icon: "🏥",
    description: "건강 관리와 습관",
    subItems: ["건강 관리 루틴", "다이어트", "병원 방문", "스트레스 관리"],
  },
];

export const OPIC_GRADES = [
  "NH",
  "NM",
  "NL",
  "IL",
  "IM1",
  "IM2",
  "IM3",
  "IH",
  "AL",
  "AH",
] as const;

export type OpicGrade = (typeof OPIC_GRADES)[number];

export const DIFFICULTY_STRUCTURE = "5-4-5-6";

export const MIN_CATEGORIES = 3;
export const MAX_CATEGORIES = 6;
