"use client";
import React from "react";
import MobileNav from "./mobile-nav";

export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-100 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <MobileNav />
          <h2 className="text-lg font-semibold">Overview</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-4">
            <input
              placeholder="Search..."
              className="px-3 py-2 rounded-md border border-slate-200 bg-slate-50 text-sm"
            />
            <button className="px-3 py-2 rounded-md bg-indigo-600 text-white text-sm">New</button>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-full bg-slate-100 w-9 h-9 flex items-center justify-center">A</button>
          </div>
        </div>
      </div>
    </header>
  );
}
