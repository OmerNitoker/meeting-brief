import { useNavigate } from "react-router-dom";
import { useMeetingsList } from "../hooks/useMeetings";
import MeetingCard from "../components/MeetingCard";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { meetings, loading } = useMeetingsList();

  return (
    <div className="animate-fade-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "#0F2040" }}>My Meetings</h2>
          {!loading && meetings.length > 0 && (
            <p className="text-sm mt-1" style={{ color: "#94A3B8" }}>
              {meetings.length} meeting{meetings.length !== 1 ? "s" : ""} total
            </p>
          )}
        </div>
        <button
          onClick={() => navigate("/upload")}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer transition-all self-start sm:self-auto"
          style={{
            background: "linear-gradient(135deg, #1E3A5F, #2563EB)",
            boxShadow: "0 2px 8px rgba(37,99,235,0.3)",
          }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 4px 14px rgba(37,99,235,0.4)")}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 2px 8px rgba(37,99,235,0.3)")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Upload Meeting
        </button>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="flex items-end gap-1.5 h-10">
            {[0,1,2,3,4].map(i => (
              <div
                key={i}
                className="w-2 rounded-full animate-wave"
                style={{
                  background: "#2563EB",
                  height: "100%",
                  animationDelay: `${i * 0.12}s`,
                  opacity: 0.6,
                }}
              />
            ))}
          </div>
          <p className="text-sm" style={{ color: "#94A3B8" }}>Loading meetings...</p>
        </div>

      ) : meetings.length === 0 ? (
        /* Empty state */
        <div
          className="rounded-2xl p-12 sm:p-16 text-center border"
          style={{ background: "#fff", borderColor: "#E2E8F0", borderStyle: "dashed" }}
        >
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-float"
            style={{ background: "linear-gradient(135deg, #EFF6FF, #DBEAFE)" }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" className="w-10 h-10">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2" style={{ color: "#0F2040" }}>
            No meetings yet
          </h3>
          <p className="text-sm mb-8 max-w-xs mx-auto leading-relaxed" style={{ color: "#94A3B8" }}>
            Upload your first meeting recording and let AI do the heavy lifting — transcription, summary, action items.
          </p>
          <button
            onClick={() => navigate("/upload")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer transition-all"
            style={{
              background: "linear-gradient(135deg, #1E3A5F, #2563EB)",
              boxShadow: "0 4px 14px rgba(37,99,235,0.35)",
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 6px 20px rgba(37,99,235,0.45)")}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 4px 14px rgba(37,99,235,0.35)")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Upload your first meeting
          </button>
        </div>

      ) : (
        <div className="space-y-3">
          {meetings.map((m, i) => (
            <div
              key={m.id}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <MeetingCard meeting={m} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
