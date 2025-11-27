interface Activity {
  user: string;
  action: string;
  date: string;
}

const dummyData: Activity[] = [
  { user: "Alice", action: "Created a new project", date: "Nov 27, 2025" },
  { user: "Bob", action: "Completed a task", date: "Nov 26, 2025" },
  { user: "Charlie", action: "Updated settings", date: "Nov 25, 2025" },
];

export default function RecentActivity() {
  return (
    <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <ul className="divide-y divide-gray-100">
        {dummyData.map((item, idx) => (
          <li key={idx} className="py-2 flex justify-between">
            <span>{item.user} {item.action}</span>
            <span className="text-gray-400 text-sm">{item.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
