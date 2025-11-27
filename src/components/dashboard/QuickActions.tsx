export default function QuickActions() {
  return (
    <div className="flex gap-4 mb-6 flex-wrap">
      <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
        + Add Project
      </button>
      <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
        + Add User
      </button>
    </div>
  );
}
