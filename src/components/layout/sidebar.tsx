"use client";

import { Home, Users, Folder, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Projects", href: "/dashboard/projects", icon: Folder },
  { label: "Users", href: "/dashboard/users", icon: Users },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-screen w-16 md:w-20 flex flex-col bg-white border-r border-slate-200 shadow-sm transition-all duration-300 hover:w-56 group">
      {/* Logo */}
      <div className="flex items-center justify-center h-16 border-b border-slate-100">
        <span className="text-indigo-600 font-bold text-lg md:block hidden group-hover:block">
          Softpire
        </span>
        <span className="text-indigo-600 font-bold text-lg md:hidden">SP</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-4 px-4 py-3 hover:bg-slate-100 transition-colors rounded-r-md",
                isActive && "bg-indigo-50 text-indigo-600 font-medium"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="hidden group-hover:block">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / User */}
      <div className="p-4 border-t border-slate-100 flex items-center gap-3 group-hover:justify-start justify-center">
        <div className="w-8 h-8 rounded-full bg-slate-200" />
        <div className="hidden group-hover:flex flex-col text-sm">
          <span className="font-medium">Marvy Plus</span>
          <span className="text-xs text-slate-500">Admin</span>
        </div>
      </div>
    </aside>
  );
}
