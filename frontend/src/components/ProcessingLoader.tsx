import { useState, useEffect } from "react";
import type { MeetingStatus } from "../types";

const transcribingMessages = [
  "לא להישבר... אנחנו עוד רגע שם!",
  "ה-AI שלנו מקשיב יותר טוב מהעמית שלך",
  "מתמלל בשקידה... גם בלי קפה",
  "שומעים כל מילה. כולל ה'אממ' האלה",
  "ממיר אודיו לטקסט כמו קסם... רק יותר מדעי",
  "רגע אחד, ה-Whisper של OpenAI עובד בשבילך",
];

const analyzingMessages = [
  "Claude מנתח את הפגישה... הוא חכם, זה לוקח שנייה",
  "מחפש החלטות, משימות, ומה בדיוק סוכם...",
  "AI קורא בין השורות. כולל מה שנאמר בסוף הפגישה",
  "מסכם הכל — ובלי לנמנם באמצע",
  "עוד רגע ויש לך סיכום שלם. בלי כאב ראש",
  "מייצר תובנות... ומקווה שהפגישה הייתה שווה",
];

const bars = [1, 2, 3, 4, 5, 6, 7];

export default function ProcessingLoader({ status }: { status: MeetingStatus }) {
  const messages = status === "transcribing" ? transcribingMessages : analyzingMessages;
  const [msgIndex, setMsgIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setMsgIndex((i) => (i + 1) % messages.length);
        setVisible(true);
      }, 300);
    }, 3500);
    return () => clearInterval(interval);
  }, [messages.length]);

  const isTranscribing = status === "transcribing";
  const accentColor = isTranscribing ? "#2563EB" : "#059669";
  const bgColor = isTranscribing ? "rgba(37,99,235,0.06)" : "rgba(5,150,105,0.06)";
  const borderColor = isTranscribing ? "rgba(37,99,235,0.15)" : "rgba(5,150,105,0.15)";

  return (
    <div
      className="rounded-2xl p-8 sm:p-10 text-center"
      style={{ background: bgColor, border: `1px solid ${borderColor}` }}
    >
      {/* Audio wave bars */}
      <div className="flex items-end justify-center gap-1.5 h-14 mb-8">
        {bars.map((_, i) => (
          <div
            key={i}
            className="w-2.5 rounded-full animate-wave"
            style={{
              background: accentColor,
              height: "100%",
              animationDelay: `${i * 0.12}s`,
              animationDuration: `${0.9 + (i % 3) * 0.15}s`,
              opacity: 0.7 + (i % 3) * 0.1,
            }}
          />
        ))}
      </div>

      {/* Status label */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <span
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
          style={{ background: accentColor + "20", color: accentColor }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: accentColor }}
          />
          {isTranscribing ? "מתמלל..." : "מנתח..."}
        </span>
      </div>

      <h3 className="text-lg font-bold mb-1" style={{ color: "#0F2040" }}>
        {isTranscribing ? "מעבד את ההקלטה" : "מנתח את התמלול"}
      </h3>
      <p className="text-sm mb-6" style={{ color: "#64748B" }}>
        {isTranscribing
          ? "ממיר את האודיו לטקסט מלא"
          : "Claude מחלץ תובנות, החלטות ומשימות"}
      </p>

      {/* Rotating Hebrew funny message */}
      <div
        className="min-h-[2.5rem] flex items-center justify-center px-4 py-2 rounded-xl"
        style={{ background: "rgba(255,255,255,0.7)" }}
      >
        <p
          key={msgIndex}
          className="text-sm font-medium animate-msg-in"
          style={{
            color: accentColor,
            direction: "rtl",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          {messages[msgIndex]}
        </p>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-2 mt-6">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{
              background: accentColor,
              animationDelay: `${i * 0.3}s`,
              opacity: 0.5 + i * 0.25,
            }}
          />
        ))}
      </div>
    </div>
  );
}
