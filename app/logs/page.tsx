import LogList from "@/components/LogList";
import type { PlantLog } from "@/types/plant";

async function getLogs(): Promise<PlantLog[]> {
  try {
    // Server Component에서 API 호출
    // 개발 환경에서는 localhost, 프로덕션에서는 절대 URL 필요
    const baseUrl =
      process.env.NODE_ENV === "production"
        ? process.env.NEXT_PUBLIC_BASE_URL || "https://your-domain.com"
        : "http://localhost:3000";

    const res = await fetch(`${baseUrl}/api/logs`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch logs");
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching logs:", error);
    // 에러 발생 시 빈 배열 반환
    return [];
  }
}

export default async function LogsPage() {
  const logs = await getLogs();

  console.log(logs);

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

      <LogList logs={logs} />
    </div>
  );
}
