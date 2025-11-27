interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  bgColor?: string; // default bg for card
  iconBg?: string;  // background for icon circle
}

export default function StatCard({
  title,
  value,
  icon,
  bgColor = "bg-white",
  iconBg = "bg-indigo-500",
}: StatCardProps) {
  return (
    <div className={`flex items-center p-4 rounded-lg shadow-sm ${bgColor}`}>
      {icon && (
        <div className={`w-12 h-12 flex items-center justify-center text-white rounded-full mr-4 ${iconBg}`}>
          {icon}
        </div>
      )}
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </div>
  );
}
