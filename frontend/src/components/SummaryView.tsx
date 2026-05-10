import type { MeetingAnalysis } from "../types";

export default function SummaryView({ analysis }: { analysis: MeetingAnalysis }) {
  return (
    <div className="space-y-6">
      {/* Summary */}
      <Section title="Summary">
        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
          {analysis.summary}
        </p>
      </Section>

      {/* Participants */}
      {analysis.participants.length > 0 && (
        <Section title="Participants">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 px-3 font-medium text-gray-600">Name</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-600">Role</th>
                </tr>
              </thead>
              <tbody>
                {analysis.participants.map((p, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-2 px-3 text-gray-900">{p.name}</td>
                    <td className="py-2 px-3 text-gray-500">{p.role || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {/* Key Topics */}
      {analysis.key_topics.length > 0 && (
        <Section title="Key Topics">
          <div className="flex flex-wrap gap-2">
            {analysis.key_topics.map((topic, i) => (
              <span
                key={i}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
              >
                {topic}
              </span>
            ))}
          </div>
        </Section>
      )}

      {/* Decisions */}
      {analysis.decisions.length > 0 && (
        <Section title="Decisions">
          <div className="space-y-3">
            {analysis.decisions.map((d, i) => (
              <div key={i} className="border-l-4 border-blue-500 pl-4">
                <p className="text-gray-900 font-medium">{d.decision}</p>
                {d.context && (
                  <p className="text-gray-500 text-sm mt-1">{d.context}</p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Action Items */}
      {analysis.action_items.length > 0 && (
        <Section title="Action Items">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 px-3 font-medium text-gray-600">Task</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-600">Assignee</th>
                  <th className="text-left py-2 px-3 font-medium text-gray-600">Deadline</th>
                </tr>
              </thead>
              <tbody>
                {analysis.action_items.map((item, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-2 px-3 text-gray-900">{item.task}</td>
                    <td className="py-2 px-3 text-gray-500">{item.assignee || "—"}</td>
                    <td className="py-2 px-3 text-gray-500">{item.deadline || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      {children}
    </div>
  );
}
