import { useState } from "react";

export default function TranscriptView({ transcript }: { transcript: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 cursor-pointer"
      >
        <h3 className="text-lg font-semibold text-gray-900">Full Transcript</h3>
        <span className="text-gray-400 text-sm">
          {expanded ? "▲ Collapse" : "▼ Expand"}
        </span>
      </button>
      {expanded && (
        <div className="px-5 pb-5 border-t border-gray-100">
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed mt-4">
            {transcript}
          </p>
        </div>
      )}
    </div>
  );
}
