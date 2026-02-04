import { mockLogs } from "@/lib/mock";
import LogList from "@/components/LogList";

export default function LogsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">로그 목록</h1>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="검색..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            disabled
          />
          <button
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled
          >
            필터
          </button>
        </div>
      </div>

      <LogList logs={mockLogs} />
    </div>
  );
}
