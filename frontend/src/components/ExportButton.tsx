import { useState } from "react";
import client from "../api/client";

export default function ExportButton({ meetingId, title }: { meetingId: string; title: string }) {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      const res = await client.get(`/api/meetings/${meetingId}/export`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = `meeting-brief-${title}.docx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      alert("Export failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={loading}
      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all border"
      style={{
        color: "#0F2040",
        borderColor: "#E2E8F0",
        background: "#fff",
      }}
      onMouseEnter={e => {
        if (!loading) {
          e.currentTarget.style.background = "#F8FAFC";
          e.currentTarget.style.borderColor = "#BFDBFE";
          e.currentTarget.style.color = "#1D4ED8";
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "#fff";
        e.currentTarget.style.borderColor = "#E2E8F0";
        e.currentTarget.style.color = "#0F2040";
      }}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
          Exporting...
        </>
      ) : (
        <>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          Download Word
        </>
      )}
    </button>
  );
}
