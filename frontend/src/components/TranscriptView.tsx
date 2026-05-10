import { useState } from "react";

export default function TranscriptView({ transcript }: { transcript: string }) {
  const [expanded, setExpanded] = useState(false);
  const wordCount = transcript.trim().split(/\s+/).length;

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{ background: "#fff", borderColor: "#E2E8F0" }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between text-left cursor-pointer transition-all"
        style={{ background: "#fff" }}
        onMouseEnter={e => (e.currentTarget.style.background = "#F8FAFC")}
        onMouseLeave={e => (e.currentTarget.style.background = "#fff")}
      >
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" className="w-4 h-4">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          <h3 className="font-bold text-base" style={{ color: "#0F2040" }}>Full Transcript</h3>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium ml-1"
            style={{ background: "#EFF6FF", color: "#1D4ED8" }}
          >
            {wordCount.toLocaleString()} words
          </span>
        </div>
        <div
          className="flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-lg transition-all"
          style={{ color: "#64748B", background: "#F1F5F9" }}
        >
          {expanded ? (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                <polyline points="18 15 12 9 6 15"/>
              </svg>
              Collapse
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
              Expand
            </>
          )}
        </div>
      </button>

      {expanded && (
        <div
          className="px-5 sm:px-6 pb-6 border-t"
          style={{ borderColor: "#F1F5F9" }}
        >
          <p
            className="text-sm leading-relaxed whitespace-pre-wrap mt-4"
            style={{ color: "#334155" }}
          >
            {transcript}
          </p>
        </div>
      )}
    </div>
  );
}
