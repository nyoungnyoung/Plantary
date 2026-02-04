import type { PlantLog, PlantStatus, Symptom } from "@/types/plant";
import { SYMPTOM_LABEL } from "@/types/plant";

export interface PlantStatusResult {
  status: PlantStatus;
  score: number;
  reasons: string[];
  lastLogDate?: string;
  lastWateredDate?: string;
  daysSinceWatered?: number;
}

/**
 * YYYY-MM-DD 문자열을 Date 객체로 변환
 */
function parseDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/**
 * 두 날짜 사이의 일수 차이 계산 (오늘 기준)
 */
function getDaysAgo(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const targetDate = parseDate(dateStr);
  targetDate.setHours(0, 0, 0, 0);
  
  const diffTime = today.getTime() - targetDate.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * 로그 배열을 날짜 기준 내림차순 정렬 (최신순)
 */
function sortLogsByDate(logs: PlantLog[]): PlantLog[] {
  return [...logs].sort((a, b) => {
    return new Date(b.logDate).getTime() - new Date(a.logDate).getTime();
  });
}

/**
 * 식물 상태를 계산합니다.
 * 
 * @example
 * ```ts
 * import { calculatePlantStatus } from '@/lib/status';
 * import { mockLogs } from '@/lib/mock';
 * 
 * const result = calculatePlantStatus(mockLogs);
 * console.log(result.status); // "healthy" | "watch" | "danger"
 * console.log(result.score); // -10 ~ +10
 * console.log(result.reasons); // ["마지막 물 준 지 4일이 지났어요.", ...]
 * ```
 */
export function calculatePlantStatus(logs: PlantLog[]): PlantStatusResult {
  if (logs.length === 0) {
    return {
      status: "watch",
      score: -1,
      reasons: ["로그 데이터가 없어요."],
    };
  }

  const sortedLogs = sortLogsByDate(logs);
  const lastLog = sortedLogs[0];
  const lastLogDate = lastLog.logDate;

  let score = 0;
  const reasons: string[] = [];

  // 마지막 물 준 날짜 찾기
  const lastWateredLog = sortedLogs.find((log) => log.watered);
  const lastWateredDate = lastWateredLog?.logDate;
  let daysSinceWatered: number | undefined;

  if (lastWateredDate) {
    daysSinceWatered = getDaysAgo(lastWateredDate);
    
    // 물 준 지 5일 이상 전이면 -4
    if (daysSinceWatered >= 5) {
      score -= 4;
      reasons.push(`마지막 물 준 지 ${daysSinceWatered}일이 지났어요.`);
    }
    // 물 준 지 3일 이상 전이면 -2
    else if (daysSinceWatered >= 3) {
      score -= 2;
      reasons.push(`마지막 물 준 지 ${daysSinceWatered}일이 지났어요.`);
    }
  } else {
    // 물 준 기록이 없으면 -2
    score -= 2;
    reasons.push("물 준 기록이 없어요.");
  }

  // 최근 2일 내 물 준 기록이 있으면 +1
  if (lastWateredDate && daysSinceWatered !== undefined && daysSinceWatered <= 2) {
    score += 1;
  }

  // 증상 점수 계산
  const symptomScores: Record<Symptom, number> = {
    mold: -3,
    pests: -3,
    yellowing: -2,
    drooping: -2,
    dry_soil: -1,
    other: -1,
  };

  const allSymptoms = new Set<Symptom>();
  sortedLogs.forEach((log) => {
    log.symptoms.forEach((symptom) => allSymptoms.add(symptom));
  });

  allSymptoms.forEach((symptom) => {
    const symptomScore = symptomScores[symptom];
    score += symptomScore;
    
    if (symptomScore <= -2) {
      reasons.push(`${SYMPTOM_LABEL[symptom]} 증상이 있어요.`);
    }
  });

  // 햇빛이 low가 연속 2일 이상인지 확인
  const recentLogs = sortedLogs.slice(0, 2);
  if (recentLogs.length >= 2 && recentLogs.every((log) => log.sunlight === "low")) {
    score -= 1;
    reasons.push("최근 이틀 연속 햇빛이 부족했어요.");
  }

  // 점수 → 상태 매핑
  let status: PlantStatus;
  if (score >= 0) {
    status = "healthy";
  } else if (score >= -3) {
    status = "watch";
  } else {
    status = "danger";
  }

  // reasons는 최대 3개만 반환
  const finalReasons = reasons.slice(0, 3);

  return {
    status,
    score,
    reasons: finalReasons,
    lastLogDate,
    lastWateredDate,
    daysSinceWatered,
  };
}

/*
 * 사용 예시:
 * 
 * import { calculatePlantStatus } from '@/lib/status';
 * import { mockLogs } from '@/lib/mock';
 * 
 * const result = calculatePlantStatus(mockLogs);
 * 
 * console.log('상태:', result.status); // "healthy" | "watch" | "danger"
 * console.log('점수:', result.score); // -10 ~ +10
 * console.log('이유:', result.reasons); // ["마지막 물 준 지 4일이 지났어요.", ...]
 * console.log('마지막 로그 날짜:', result.lastLogDate); // "2024-01-15"
 * console.log('마지막 물 준 날짜:', result.lastWateredDate); // "2024-01-12"
 * console.log('물 준 지 경과 일수:', result.daysSinceWatered); // 3
 */
