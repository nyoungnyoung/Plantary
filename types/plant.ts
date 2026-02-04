// Plant types and related constants

export type PlantStatus = "healthy" | "watch" | "danger";

export type Sunlight = "low" | "medium" | "high";

export type Symptom = "drooping" | "yellowing" | "dry_soil" | "mold" | "pests" | "other";

export interface Plant {
  id: string;
  name: string;
  startedAt: string; // YYYY-MM-DD
  createdAt: string; // ISO
}

export interface PlantLog {
  id: string;
  plantId: string;
  logDate: string; // YYYY-MM-DD
  watered: boolean;
  sunlight: Sunlight;
  symptoms: Symptom[];
  note: string;
  createdAt: string; // ISO
}

// Label mappings for display
/**
 * 식물 상태
 * healthy: 건강함
 * watch: 주의
 * danger: 위험
 */
export const STATUS_LABEL: Record<PlantStatus, string> = {
  healthy: "건강함",
  watch: "주의",
  danger: "위험",
};

/**
 * 햇빛 양
 * low: 낮음
 * medium: 보통
 * high: 높음
 */
export const SUNLIGHT_LABEL: Record<Sunlight, string> = {
  low: "낮음",
  medium: "보통",
  high: "높음",
};

/**
 * 증상
 * drooping: 시들음
 * yellowing: 노랗게 변함
 * dry_soil: 건조한 토양
 * mold: 곰팡이
 * pests: 해충
 * other: 기타
 */
export const SYMPTOM_LABEL: Record<Symptom, string> = {
  drooping: "시들음",
  yellowing: "노랗게 변함",
  dry_soil: "건조한 토양",
  mold: "곰팡이",
  pests: "해충",
  other: "기타",
};
