"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-16 md:left-20 right-0 top-0 h-16 border-b border-slate-200 bg-white flex items-center px-4 z-10">
      {/* Mobile menu */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden p-2 rounded-md border border-slate-200"
      >
        <Menu className="w-5 h-5" />
      </button>

      <h2 className="text-lg font-semibold ml-4">Dashboard</h2>

      <div className="ml-auto flex items-center gap-4">
        <button className="p-2 rounded-full bg-slate-100 w-9 h-9 flex items-center justify-center">
          A
        </button>
      </div>
    </header>
  );
}
