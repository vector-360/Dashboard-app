"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="md:hidden p-2 rounded-md bg-slate-100"
        aria-label="Open menu"
      >
        <Menu className="w-4 h-4" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden" onClick={() => setOpen(false)}>
          <aside
            className="w-64 bg-white h-full p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="font-semibold">Menu</div>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X />
              </button>
            </div>

            <nav className="flex flex-col gap-2">
              <Link href="/dashboard" onClick={() => setOpen(false)} className="p-2 rounded hover:bg-slate-50">Overview</Link>
              <Link href="/dashboard/users" onClick={() => setOpen(false)} className="p-2 rounded hover:bg-slate-50">Users</Link>
              <Link href="/dashboard/analytics" onClick={() => setOpen(false)} className="p-2 rounded hover:bg-slate-50">Analytics</Link>
              <Link href="/dashboard/settings" onClick={() => setOpen(false)} className="p-2 rounded hover:bg-slate-50">Settings</Link>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
