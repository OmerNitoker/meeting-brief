import type { MeetingAnalysis } from "../types";

export default function SummaryView({ analysis }: { analysis: MeetingAnalysis }) {
  return (
    <div className="space-y-4">
      {/* Summary */}
      <Section
        title="Summary"
        icon={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <line x1="21" y1="10" x2="7" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="7" y2="18"/>
          </svg>
        }
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#334155" }}>
          {analysis.summary}
        </p>
      </Section>

      {/* Key Topics */}
      {analysis.key_topics.length > 0 && (
        <Section
          title="Key Topics"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>
            </svg>
          }
        >
          <div className="flex flex-wrap gap-2">
            {analysis.key_topics.map((topic, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-sm font-medium"
                style={{ background: "#EFF6FF", color: "#1D4ED8" }}
              >
                {topic}
              </span>
            ))}
          </div>
        </Section>
      )}

      {/* Participants */}
      {analysis.participants.length > 0 && (
        <Section
          title="Participants"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          }
        >
          <div className="divide-y" style={{ borderColor: "#F1F5F9" }}>
            {analysis.participants.map((p, i) => (
              <div key={i} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ background: `hsl(${(i * 67) % 360}, 55%, 45%)` }}
                >
                  {p.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: "#0F2040" }}>{p.name}</p>
                  {p.role && <p className="text-xs" style={{ color: "#94A3B8" }}>{p.role}</p>}
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Decisions */}
      {analysis.decisions.length > 0 && (
        <Section
          title="Decisions"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
          }
        >
          <div className="space-y-3">
            {analysis.decisions.map((d, i) => (
              <div
                key={i}
                className="pl-4 border-l-2"
                style={{ borderColor: "#2563EB" }}
              >
                <p className="text-sm font-semibold" style={{ color: "#0F2040" }}>{d.decision}</p>
                {d.context && (
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: "#64748B" }}>{d.context}</p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Action Items */}
      {analysis.action_items.length > 0 && (
        <Section
          title="Action Items"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          }
        >
          <div className="space-y-3">
            {analysis.action_items.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{ background: "#F8FAFC" }}
              >
                <div
                  className="w-5 h-5 rounded-full border-2 shrink-0 mt-0.5"
                  style={{ borderColor: "#059669" }}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium" style={{ color: "#0F2040" }}>{item.task}</p>
                  <div className="flex flex-wrap gap-3 mt-1">
                    {item.assignee && (
                      <span className="text-xs" style={{ color: "#64748B" }}>
                        <span style={{ color: "#94A3B8" }}>Assignee: </span>{item.assignee}
                      </span>
                    )}
                    {item.deadline && (
                      <span className="text-xs" style={{ color: "#64748B" }}>
                        <span style={{ color: "#94A3B8" }}>Due: </span>{item.deadline}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border p-5 sm:p-6"
      style={{ background: "#fff", borderColor: "#E2E8F0" }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span style={{ color: "#2563EB" }}>{icon}</span>
        <h3 className="font-bold text-base" style={{ color: "#0F2040" }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}
