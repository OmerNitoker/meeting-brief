import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const navigate = useNavigate();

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
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg mb-2">No meetings yet</p>
        <p className="text-sm">Upload your first meeting recording to get started</p>
      </div>
    </div>
  );
}
