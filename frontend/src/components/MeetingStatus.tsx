import type { MeetingStatus as Status } from "../types";

const statusConfig: Record<Status, { label: string; className: string }> = {
  transcribing: {
    label: "Transcribing...",
    className: "bg-yellow-100 text-yellow-800",
  },
  analyzing: {
    label: "Analyzing...",
    className: "bg-blue-100 text-blue-800",
  },
  completed: {
    label: "Completed",
    className: "bg-green-100 text-green-800",
  },
  error: {
    label: "Error",
    className: "bg-red-100 text-red-800",
  },
};

export default function MeetingStatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status] || statusConfig.error;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}
    >
      {(status === "transcribing" || status === "analyzing") && (
        <span className="animate-spin mr-1.5 h-3 w-3 border-2 border-current border-t-transparent rounded-full" />
      )}
      {config.label}
    </span>
  );
}
