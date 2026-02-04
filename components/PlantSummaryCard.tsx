import type { Plant, PlantLog } from "@/types/plant";
import { calculatePlantStatus } from "@/lib/status";
import StatusBadge from "./StatusBadge";

interface PlantSummaryCardProps {
  plant: Plant;
  logs: PlantLog[];
}

export default function PlantSummaryCard({ plant, logs }: PlantSummaryCardProps) {
  const statusResult = calculatePlantStatus(logs);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{plant.name}</h2>
          <p className="text-sm text-gray-500">시작일: {plant.startedAt}</p>
        </div>
        <StatusBadge status={statusResult.status} />
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">마지막 물 준 날짜</p>
            <p className="text-base font-medium text-gray-900">
              {statusResult.lastWateredDate || "기록 없음"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">물 준 지 경과</p>
            <p className="text-base font-medium text-gray-900">
              {statusResult.daysSinceWatered !== undefined
                ? `${statusResult.daysSinceWatered}일`
                : "-"}
            </p>
          </div>
        </div>

        {statusResult.reasons.length > 0 && (
          <div>
            <p className="text-sm text-gray-500 mb-2">상태 이유</p>
            <ul className="space-y-1">
              {statusResult.reasons.map((reason, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start">
                  <span className="mr-2">•</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-400">점수: {statusResult.score}</p>
        </div>
      </div>
    </div>
  );
}
