import type { Plant, PlantLog, Sunlight, Symptom } from "@/types/plant";

// 날짜 유틸리티 함수
function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDateDaysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatDate(date);
}

/**
 * logDate 기준 날짜에 자연스러운 시간(오전 9시~오후 9시)을 추가하여 createdAt 생성
 */
function createRealisticCreatedAt(logDate: string): string {
  const date = new Date(logDate);
  // 오전 9시(9) ~ 오후 9시(21) 사이 랜덤 시간
  const hour = 9 + Math.floor(Math.random() * 13);
  const minute = Math.floor(Math.random() * 60);
  const second = Math.floor(Math.random() * 60);
  
  date.setHours(hour, minute, second, 0);
  return date.toISOString();
}

/**
 * UUID 생성 (Node.js와 브라우저 모두 지원)
 */
function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // 폴백: 간단한 랜덤 ID 생성
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

// Mock Plant 데이터
export const mockPlant: Plant = {
  id: "1",
  name: "Basil",
  startedAt: getDateDaysAgo(18), // 약 2.5주 전
  createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
};

/**
 * Mock 로그 생성 함수 (재사용 가능)
 */
export function createMockLog(
  plantId: string,
  daysAgo: number,
  watered: boolean,
  sunlight: Sunlight,
  symptoms: Symptom[],
  note: string
): PlantLog {
  const now = new Date();
  const logDateObj = new Date(now);
  logDateObj.setDate(logDateObj.getDate() - daysAgo);
  const logDate = formatDate(logDateObj);
  
  return {
    id: generateId(),
    plantId,
    logDate,
    watered,
    sunlight,
    symptoms,
    note,
    createdAt: createRealisticCreatedAt(logDate),
  };
}

// Mock Logs 데이터 (최근 7일)
export const mockLogs: PlantLog[] = [
  createMockLog(mockPlant.id, 0, true, "high", [], "오늘 햇빛이 잘 들어서 물을 충분히 줬어요. 잎이 싱싱해 보입니다."),
  createMockLog(mockPlant.id, 1, false, "medium", ["dry_soil"], "토양이 조금 건조하지만 아직 괜찮아 보여요. 내일 물 주기로."),
  createMockLog(mockPlant.id, 2, true, "medium", [], "물을 주고 실내로 옮겼어요."),
  createMockLog(mockPlant.id, 3, false, "low", ["drooping"], "약간 시들어 보이는데 햇빛이 부족한 것 같아요."),
  createMockLog(mockPlant.id, 4, true, "high", [], "햇볕이 좋은 날이라 베란다에 두고 물도 충분히 줬어요."),
  createMockLog(mockPlant.id, 5, true, "medium", ["yellowing"], "아래쪽 잎이 조금 노랗게 변했지만 새 잎은 잘 자라고 있어요."),
  createMockLog(mockPlant.id, 6, false, "low", [], "주말이라 물 주는 걸 깜빡했네요. 내일 꼭 주겠습니다."),
];

/**
 * 로그를 날짜 내림차순으로 정렬 (최신순)
 * 같은 날짜 내에서는 createdAt 기준으로 정렬
 */
export function sortLogsByDateDesc(logs: PlantLog[]): PlantLog[] {
  return [...logs].sort((a, b) => {
    // 먼저 logDate로 정렬
    const dateDiff = new Date(b.logDate).getTime() - new Date(a.logDate).getTime();
    if (dateDiff !== 0) return dateDiff;
    // 같은 날짜면 createdAt으로 정렬 (최신순)
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

/**
 * 로그를 날짜 오름차순으로 정렬 (과거순)
 * 같은 날짜 내에서는 createdAt 기준으로 정렬
 */
export function sortLogsByDateAsc(logs: PlantLog[]): PlantLog[] {
  return [...logs].sort((a, b) => {
    // 먼저 logDate로 정렬
    const dateDiff = new Date(a.logDate).getTime() - new Date(b.logDate).getTime();
    if (dateDiff !== 0) return dateDiff;
    // 같은 날짜면 createdAt으로 정렬 (과거순)
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });
}
