import type { PlantLog } from "@/types/plant";
import { SUNLIGHT_LABEL, SYMPTOM_LABEL } from "@/types/plant";
import { sortLogsByDateDesc } from "@/lib/mock";

interface LogListProps {
  logs: PlantLog[];
}

export default function LogList({ logs }: LogListProps) {
  const sortedLogs = sortLogsByDateDesc(logs);

  if (sortedLogs.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">로그가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sortedLogs.map((log) => (
        <div
          key={log.id}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {log.logDate}
              </h3>
              <div className="flex items-center gap-3 text-sm">
                <span
                  className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                    log.watered
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {log.watered ? "물 줌" : "물 안 줌"}
                </span>
                <span className="text-gray-600">
                  햇빛: {SUNLIGHT_LABEL[log.sunlight]}
                </span>
              </div>
            </div>
          </div>

          {log.symptoms.length > 0 && (
            <div className="mb-2">
              <p className="text-xs text-gray-500 mb-1">증상</p>
              <div className="flex flex-wrap gap-1">
                {log.symptoms.map((symptom) => (
                  <span
                    key={symptom}
                    className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-orange-100 text-orange-800"
                  >
                    {SYMPTOM_LABEL[symptom]}
                  </span>
                ))}
              </div>
            </div>
          )}

          {log.note && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-sm text-gray-700 line-clamp-2">{log.note}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
