import { useNavigate } from "react-router-dom";
import type { MeetingListItem } from "../types";
import MeetingStatusBadge from "./MeetingStatus";

export default function MeetingCard({ meeting }: { meeting: MeetingListItem }) {
  const navigate = useNavigate();

  const date = new Date(meeting.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      onClick={() => navigate(`/meetings/${meeting.id}`)}
      className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {meeting.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{date}</p>
          <p className="text-xs text-gray-400 mt-1 truncate">
            {meeting.original_filename}
          </p>
        </div>
        <MeetingStatusBadge status={meeting.status} />
      </div>
    </div>
  );
}
