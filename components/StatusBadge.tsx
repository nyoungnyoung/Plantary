import type { PlantStatus } from "@/types/plant";
import { STATUS_LABEL } from "@/types/plant";

interface StatusBadgeProps {
  status: PlantStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const statusStyles = {
    healthy: "bg-green-100 text-green-800 border-green-200",
    watch: "bg-yellow-100 text-yellow-800 border-yellow-200",
    danger: "bg-red-100 text-red-800 border-red-200",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${statusStyles[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
