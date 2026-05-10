import type { MeetingStatus as Status } from "../types";

const statusConfig: Record<Status, { label: string; color: string; bg: string; dot?: boolean }> = {
  transcribing: {
    label: "Transcribing",
    color: "#1D4ED8",
    bg: "#DBEAFE",
    dot: true,
  },
  analyzing: {
    label: "Analyzing",
    color: "#6D28D9",
    bg: "#EDE9FE",
    dot: true,
  },
  completed: {
    label: "Completed",
    color: "#065F46",
    bg: "#D1FAE5",
  },
  error: {
    label: "Error",
    color: "#991B1B",
    bg: "#FEE2E2",
  },
};

export default function MeetingStatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status] ?? statusConfig.error;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ color: config.color, background: config.bg }}
    >
      {config.dot ? (
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ background: config.color }}
        />
      ) : (
        status === "completed" ? (
          <svg viewBox="0 0 24 24" fill="none" stroke={config.color} strokeWidth="2.5" className="w-3 h-3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke={config.color} strokeWidth="2" className="w-3 h-3">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        )
      )}
      {config.label}
    </span>
  );
}
