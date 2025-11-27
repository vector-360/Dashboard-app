import StatCard from "@/components/dashboard/StatCard";
import RecentActivity from "@/components/dashboard/RecentActivity";
import QuickActions from "@/components/dashboard/QuickActions";
import { Users, Folder, DollarSign } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <QuickActions />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Users" value={152} icon={<Users className="w-6 h-6" />} iconBg="bg-blue-500" />
        <StatCard title="Projects" value={24} icon={<Folder className="w-6 h-6" />} iconBg="bg-purple-500" />
        <StatCard title="Revenue" value="$12,450" icon={<DollarSign className="w-6 h-6" />} iconBg="bg-green-500" />
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
}
