import { useState, useRef, type DragEvent, type ChangeEvent } from "react";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

const ACCEPTED = ".mp3,.wav,.m4a,.webm,.ogg";

export default function FileUpload({ onFileSelect, disabled }: FileUploadProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    if (!disabled) setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      className="rounded-2xl p-10 sm:p-14 text-center border-2 border-dashed transition-all"
      style={{
        borderColor: disabled ? "#E2E8F0" : dragging ? "#2563EB" : "#CBD5E1",
        background: disabled
          ? "#F8FAFC"
          : dragging
          ? "rgba(37,99,235,0.04)"
          : "#fff",
        cursor: disabled ? "not-allowed" : "pointer",
      }}
      onMouseEnter={e => {
        if (!disabled && !dragging) {
          e.currentTarget.style.borderColor = "#93C5FD";
          e.currentTarget.style.background = "rgba(37,99,235,0.02)";
        }
      }}
      onMouseLeave={e => {
        if (!disabled && !dragging) {
          e.currentTarget.style.borderColor = "#CBD5E1";
          e.currentTarget.style.background = "#fff";
        }
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED}
        onChange={handleChange}
        className="hidden"
        disabled={disabled}
      />

      {/* Icon */}
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform"
        style={{
          background: dragging
            ? "linear-gradient(135deg, #DBEAFE, #EFF6FF)"
            : "linear-gradient(135deg, #F1F5F9, #E2E8F0)",
          transform: dragging ? "scale(1.05)" : "scale(1)",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke={dragging ? "#2563EB" : "#94A3B8"}
          strokeWidth="1.5"
          className="w-8 h-8 transition-colors"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
      </div>

      <p className="font-semibold mb-1" style={{ color: dragging ? "#1D4ED8" : "#0F2040" }}>
        {dragging ? "Drop it like it's hot!" : "Drag & drop your audio file"}
      </p>
      <p className="text-sm" style={{ color: "#94A3B8" }}>
        or{" "}
        <span style={{ color: "#2563EB", fontWeight: 600 }}>browse files</span>
        {" "}— MP3, WAV, M4A, WebM, OGG (max 50MB)
      </p>
    </div>
  );
}
