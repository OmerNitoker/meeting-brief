import { useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../api/client";
import FileUpload from "../components/FileUpload";

export default function UploadPage() {
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setError("");
    const name = file.name.replace(/\.[^.]+$/, "");
    if (!title) setTitle(name);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", selectedFile);
    if (title) formData.append("title", title);

    try {
      const res = await client.post("/api/meetings/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => {
          if (e.total) setProgress(Math.round((e.loaded * 100) / e.total));
        },
      });
      navigate(`/meetings/${res.data.id}`);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Upload failed. Please try again.");
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-up">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold" style={{ color: "#0F2040" }}>Upload Meeting</h2>
        <p className="text-sm mt-1" style={{ color: "#94A3B8" }}>
          Upload an audio recording and get a full transcript + AI summary
        </p>
      </div>

      <FileUpload onFileSelect={handleFileSelect} disabled={uploading} />

      {selectedFile && (
        <div
          className="mt-5 rounded-2xl border p-5 space-y-5"
          style={{ background: "#fff", borderColor: "#E2E8F0" }}
        >
          {/* File info */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "#EFF6FF" }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" className="w-5 h-5">
                  <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate" style={{ color: "#0F2040" }}>
                  {selectedFile.name}
                </p>
                <p className="text-xs" style={{ color: "#94A3B8" }}>
                  {(selectedFile.size / 1024 / 1024).toFixed(1)} MB
                </p>
              </div>
            </div>
            {!uploading && (
              <button
                onClick={() => { setSelectedFile(null); setTitle(""); }}
                className="text-xs font-medium px-3 py-1.5 rounded-lg cursor-pointer transition-all shrink-0"
                style={{ color: "#94A3B8", background: "#F8FAFC" }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = "#DC2626";
                  e.currentTarget.style.background = "#FEF2F2";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = "#94A3B8";
                  e.currentTarget.style.background = "#F8FAFC";
                }}
              >
                Remove
              </button>
            )}
          </div>

          {/* Title input */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: "#0F2040" }}>
              Meeting Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={uploading}
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
              style={{
                borderColor: "#E2E8F0",
                background: uploading ? "#F8FAFC" : "#F8FAFC",
                color: "#0F172A",
              }}
              onFocus={e => {
                e.target.style.borderColor = "#2563EB";
                e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)";
                e.target.style.background = "#fff";
              }}
              onBlur={e => {
                e.target.style.borderColor = "#E2E8F0";
                e.target.style.boxShadow = "none";
                e.target.style.background = "#F8FAFC";
              }}
              placeholder="e.g. Weekly Team Sync"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-2 bg-red-50 text-red-700 text-sm px-4 py-3 rounded-xl border border-red-100">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 mt-0.5 shrink-0">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </div>
          )}

          {/* Upload button / progress */}
          {uploading ? (
            <div>
              <div className="flex justify-between text-xs font-medium mb-2" style={{ color: "#64748B" }}>
                <span>Uploading...</span>
                <span style={{ color: "#2563EB" }}>{progress}%</span>
              </div>
              <div className="w-full rounded-full h-2" style={{ background: "#E2E8F0" }}>
                <div
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #1E3A5F, #2563EB)",
                  }}
                />
              </div>
              <p className="text-xs mt-3 text-center" style={{ color: "#94A3B8" }}>
                Almost there, hang tight!
              </p>
            </div>
          ) : (
            <button
              onClick={handleUpload}
              className="w-full py-3 rounded-xl font-semibold text-white text-sm cursor-pointer transition-all"
              style={{
                background: "linear-gradient(135deg, #1E3A5F, #2563EB)",
                boxShadow: "0 4px 14px rgba(37,99,235,0.35)",
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 6px 20px rgba(37,99,235,0.45)")}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 4px 14px rgba(37,99,235,0.35)")}
            >
              Upload & Process
            </button>
          )}
        </div>
      )}
    </div>
  );
}
