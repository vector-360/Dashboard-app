import React from "react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border"> 
          <div className="text-xs text-slate-500">Revenue</div>
          <div className="text-2xl font-semibold mt-2">₦ 324,200</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="text-xs text-slate-500">Active Users</div>
          <div className="text-2xl font-semibold mt-2">1,230</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="text-xs text-slate-500">New Signups</div>
          <div className="text-2xl font-semibold mt-2">48</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="text-xs text-slate-500">Conversion</div>
          <div className="text-2xl font-semibold mt-2">4.2%</div>
        </div>
      </div>

      {/* Charts & Recent Users */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white p-4 rounded-lg border shadow-sm">
          <h3 className="text-sm font-medium mb-3">Monthly Revenue (sample)</h3>
          <div className="h-56 flex items-center justify-center text-slate-400">Chart placeholder</div>
        </div>
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <h3 className="text-sm font-medium mb-3">Recent Users</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200" />
              <div>
                <div className="text-sm font-medium">Ada Lovelace</div>
                <div className="text-xs text-slate-500">ada@domain.com</div>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200" />
              <div>
                <div className="text-sm font-medium">Alan Turing</div>
                <div className="text-xs text-slate-500">alan@domain.com</div>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
