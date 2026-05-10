import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useMeeting } from "../hooks/useMeetings";
import MeetingStatusBadge from "../components/MeetingStatus";
import SummaryView from "../components/SummaryView";
import TranscriptView from "../components/TranscriptView";
import ExportButton from "../components/ExportButton";
import ProcessingLoader from "../components/ProcessingLoader";
import client from "../api/client";

const loadingMessages = [
  { text: "טוען פגישה...", delay: 0 },
  { text: "עוד רגע...", delay: 3000 },
  { text: "תחזיקו מעמד!", delay: 7000 },
  { text: "סבלנות, הכל בדרך אליכם", delay: 12000 },
  { text: "גם ה-AI צריך קצת זמן לחשוב 🤔", delay: 18000 },
  { text: "אנחנו עדיין פה, מבטיחים!", delay: 25000 },
  { text: "ממש עוד שנייה... או שתיים", delay: 33000 },
];

function LoadingScreen() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    loadingMessages.forEach((msg, i) => {
      if (i === 0) return;
      const t = setTimeout(() => {
        setVisible(false);
        setTimeout(() => {
          setMsgIndex(i);
          setVisible(true);
        }, 250);
      }, msg.delay);
      timers.push(t);
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="flex items-end gap-1.5 h-8">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-1.5 rounded-full animate-wave"
            style={{
              background: "#2563EB",
              height: "100%",
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>
      <p
        className="text-sm transition-opacity duration-250"
        style={{ color: "#94A3B8", opacity: visible ? 1 : 0 }}
      >
        {loadingMessages[msgIndex].text}
      </p>
    </div>
  );
}

export default function MeetingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { meeting, loading } = useMeeting(id);

  const handleDelete = async () => {
    if (!meeting || !confirm("Are you sure you want to delete this meeting?")) return;
    try {
      await client.delete(`/api/meetings/${meeting.id}`);
      navigate("/");
    } catch {
      alert("Failed to delete meeting");
    }
  };

  if (loading) return <LoadingScreen />;

  if (!meeting) {
    return (
      <div className="text-center py-24">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ background: "#F1F5F9" }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.5" className="w-8 h-8">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <p className="text-lg font-semibold mb-1" style={{ color: "#0F2040" }}>Meeting not found</p>
        <p className="text-sm mb-6" style={{ color: "#94A3B8" }}>This meeting may have been deleted</p>
        <button
          onClick={() => navigate("/")}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
          style={{ background: "linear-gradient(135deg, #1E3A5F, #2563EB)" }}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const date = new Date(meeting.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-4 cursor-pointer transition-all"
          style={{ color: "#64748B" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#0F2040")}
          onMouseLeave={e => (e.currentTarget.style.color = "#64748B")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back to Dashboard
        </button>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold break-words" style={{ color: "#0F2040" }}>
              {meeting.title}
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <MeetingStatusBadge status={meeting.status} />
              <span className="text-sm" style={{ color: "#94A3B8" }}>{date}</span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "#F1F5F9", color: "#64748B" }}
              >
                {(meeting.file_size_bytes / 1024 / 1024).toFixed(1)} MB
              </span>
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            {meeting.status === "completed" && (
              <ExportButton meetingId={meeting.id} title={meeting.title} />
            )}
            <button
              onClick={handleDelete}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium cursor-pointer transition-all border"
              style={{ color: "#DC2626", borderColor: "#FECACA" }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "#FEF2F2";
                e.currentTarget.style.borderColor = "#FCA5A5";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "#FECACA";
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
              </svg>
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Processing loader */}
      {(meeting.status === "transcribing" || meeting.status === "analyzing") && (
        <ProcessingLoader status={meeting.status} />
      )}

      {/* Error */}
      {meeting.status === "error" && (
        <div
          className="rounded-2xl p-6 border"
          style={{ background: "#FEF2F2", borderColor: "#FECACA" }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "#FEE2E2" }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" className="w-5 h-5">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div>
              <p className="font-semibold" style={{ color: "#991B1B" }}>Processing failed</p>
              <p className="text-sm mt-1" style={{ color: "#DC2626" }}>
                {meeting.error_message || "An unexpected error occurred. Please try uploading again."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Analysis results */}
      {meeting.status === "completed" && meeting.analysis && (
        <SummaryView analysis={meeting.analysis} />
      )}

      {/* Transcript */}
      {meeting.transcript && <TranscriptView transcript={meeting.transcript} />}
    </div>
  );
}
