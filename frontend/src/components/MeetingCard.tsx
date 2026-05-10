import { useNavigate } from "react-router-dom";
import type { MeetingListItem } from "../types";
import MeetingStatusBadge from "./MeetingStatus";

export default function MeetingCard({ meeting }: { meeting: MeetingListItem }) {
  const navigate = useNavigate();

  const date = new Date(meeting.created_at).toLocaleDateString("he-IL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const time = new Date(meeting.created_at).toLocaleTimeString("he-IL", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const isProcessing = meeting.status === "transcribing" || meeting.status === "analyzing";

  return (
    <div
      onClick={() => navigate(`/meetings/${meeting.id}`)}
      className="group rounded-2xl p-4 sm:p-5 cursor-pointer transition-all border"
      style={{
        background: "#fff",
        borderColor: "#E2E8F0",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(30,58,95,0.1)";
        e.currentTarget.style.borderColor = "#BFDBFE";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)";
        e.currentTarget.style.borderColor = "#E2E8F0";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Row 1: icon + title + arrow */}
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all group-hover:scale-105"
          style={{
            background: isProcessing
              ? "linear-gradient(135deg, #DBEAFE, #EFF6FF)"
              : "linear-gradient(135deg, #EFF6FF, #F0FDF4)",
          }}
        >
          {isProcessing ? (
            <div className="flex items-end gap-0.5 h-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1 rounded-full animate-wave"
                  style={{
                    background: "#2563EB",
                    height: "100%",
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="2" className="w-4 h-4">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>
            </svg>
          )}
        </div>

        {/* Title */}
        <h3
          className="flex-1 font-semibold text-sm sm:text-base truncate transition-colors group-hover:text-blue-700"
          style={{ color: "#0F2040" }}
        >
          {meeting.title}
        </h3>

        {/* Arrow */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="2"
          className="w-4 h-4 shrink-0 transition-all group-hover:stroke-blue-400 group-hover:translate-x-0.5"
        >
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </div>

      {/* Row 2: status badge + date/time */}
      <div className="flex items-center gap-2 mt-2.5 ml-12">
        <MeetingStatusBadge status={meeting.status} />
        <span className="text-xs" style={{ color: "#CBD5E1" }}>·</span>
        <span className="text-xs" style={{ color: "#94A3B8" }}>{date}</span>
        <span className="text-xs hidden sm:inline" style={{ color: "#CBD5E1" }}>·</span>
        <span className="text-xs hidden sm:inline" style={{ color: "#94A3B8" }}>{time}</span>
      </div>
    </div>
  );
}
