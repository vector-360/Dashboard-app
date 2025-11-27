"use client";
import React from "react";
import Link from "next/link";
import { Home, Users, Settings, BarChart2 } from "lucide-react";
import clsx from "clsx";

const nav = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white border-r border-slate-200 hidden md:flex flex-col">
      <div className="px-6 py-5 border-b border-slate-100">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">SP</div>
          <div>
            <h1 className="text-sm font-semibold">Softpire</h1>
            <p className="text-xs text-slate-500">Dashboard</p>
          </div>
        </Link>
      </div>

      <nav className="p-4 flex-1 overflow-auto">
        <ul className="space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    "group flex items-center gap-3 px-3 py-2 rounded-md text-sm hover:bg-slate-50"
                  )}
                >
                  <Icon className="w-4 h-4 text-slate-600 group-hover:text-indigo-600" />
                  <span className="text-slate-700">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="text-xs text-slate-500">Logged in as</div>
        <div className="mt-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-200" />
          <div>
            <div className="text-sm font-medium">Marvy Plus</div>
            <div className="text-xs text-slate-500">Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
