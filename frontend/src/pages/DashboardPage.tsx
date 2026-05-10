import { useNavigate } from "react-router-dom";
import { useMeetingsList } from "../hooks/useMeetings";
import MeetingCard from "../components/MeetingCard";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { meetings, loading } = useMeetingsList();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">My Meetings</h2>
        <button
          onClick={() => navigate("/upload")}
          className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 cursor-pointer"
        >
          + Upload Meeting
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
        </div>
      ) : meetings.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg mb-2">No meetings yet</p>
          <p className="text-sm">
            Upload your first meeting recording to get started
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {meetings.map((m) => (
            <MeetingCard key={m.id} meeting={m} />
          ))}
        </div>
      )}
    </div>
  );
}
