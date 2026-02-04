import { mockLogs } from "@/lib/mock";
import { calculatePlantStatus } from "@/lib/status";

export default function Dashboard() {
  console.log("createdAt samples:", mockLogs.slice(0, 3).map(l => l.createdAt));

  console.log(calculatePlantStatus(mockLogs));
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">대시보드</h1>
      <p className="text-gray-600">
        여기에 식물 관리 대시보드 기능이 들어갈 예정입니다. 
        식물 목록, 물주기 알림, 성장 기록 등을 한눈에 볼 수 있는 화면이 될 예정입니다.
      </p>
    </div>
  );
}