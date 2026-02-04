import { mockPlant, mockLogs } from "@/lib/mock";
import PlantSummaryCard from "@/components/PlantSummaryCard";
import LogList from "@/components/LogList";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">대시보드</h1>

      <section>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">요약</h2>
        <PlantSummaryCard plant={mockPlant} logs={mockLogs} />
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">최근 로그</h2>
        <LogList logs={mockLogs} />
      </section>
    </div>
  );
}