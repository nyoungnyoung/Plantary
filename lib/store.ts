import type { PlantLog } from "@/types/plant";
import { mockLogs } from "./mock";
import { mockPlant } from "./mock";

// In-memory store for logs
let logs: PlantLog[] = [...mockLogs];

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

/**
 * 모든 로그를 가져옵니다.
 */
export function getLogs(): PlantLog[] {
  return [...logs];
}

/**
 * 새로운 로그를 추가합니다.
 */
export function addLog(input: {
  plantId: string;
  logDate: string; // YYYY-MM-DD
  watered: boolean;
  sunlight: "low" | "medium" | "high";
  symptoms: string[];
  note: string;
}): PlantLog {
  const newLog: PlantLog = {
    id: generateId(),
    plantId: input.plantId,
    logDate: input.logDate,
    watered: input.watered,
    sunlight: input.sunlight,
    symptoms: input.symptoms as PlantLog["symptoms"],
    note: input.note,
    createdAt: new Date().toISOString(),
  };

  logs.push(newLog);
  return newLog;
}

/**
 * Store 초기화 (테스트용)
 */
export function resetStore(): void {
  logs = [...mockLogs];
}
