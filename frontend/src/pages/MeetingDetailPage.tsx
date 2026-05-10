import { useParams, useNavigate } from "react-router-dom";
import { useMeeting } from "../hooks/useMeetings";
import MeetingStatusBadge from "../components/MeetingStatus";
import SummaryView from "../components/SummaryView";
import TranscriptView from "../components/TranscriptView";
import ExportButton from "../components/ExportButton";
import client from "../api/client";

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

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
      </div>
    );
  }

  if (!meeting) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-gray-500">Meeting not found</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 text-blue-600 hover:underline cursor-pointer"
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <button
            onClick={() => navigate("/")}
            className="text-sm text-gray-500 hover:text-gray-700 mb-2 cursor-pointer"
          >
            ← Back to Dashboard
          </button>
          <h2 className="text-2xl font-bold text-gray-900">{meeting.title}</h2>
          <div className="flex items-center gap-3 mt-2">
            <MeetingStatusBadge status={meeting.status} />
            <span className="text-sm text-gray-500">{date}</span>
            <span className="text-sm text-gray-400">
              {(meeting.file_size_bytes / 1024 / 1024).toFixed(1)} MB
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          {meeting.status === "completed" && (
            <ExportButton meetingId={meeting.id} title={meeting.title} />
          )}
          <button
            onClick={handleDelete}
            className="border border-red-300 text-red-600 px-4 py-2 rounded-md font-medium hover:bg-red-50 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Processing Status */}
      {(meeting.status === "transcribing" || meeting.status === "analyzing") && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4" />
          <p className="text-blue-800 font-medium">
            {meeting.status === "transcribing"
              ? "Transcribing your meeting..."
              : "Analyzing the transcript..."}
          </p>
          <p className="text-blue-600 text-sm mt-1">
            This may take a few minutes. The page will update automatically.
          </p>
        </div>
      )}

      {/* Error */}
      {meeting.status === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-5">
          <p className="text-red-800 font-medium">Processing failed</p>
          <p className="text-red-600 text-sm mt-1">
            {meeting.error_message || "An unexpected error occurred."}
          </p>
        </div>
      )}

      {/* Analysis Results */}
      {meeting.status === "completed" && meeting.analysis && (
        <SummaryView analysis={meeting.analysis} />
      )}

      {/* Transcript */}
      {meeting.transcript && <TranscriptView transcript={meeting.transcript} />}
    </div>
  );
}
