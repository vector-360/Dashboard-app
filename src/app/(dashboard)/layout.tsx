import React from "react";
import "./globals.css"; // now it works because layout.tsx is at the same level as globals.css
import Sidebar from "../../components/layout/sidebar";
import Navbar from "../../components/layout/navbar";
import PageWrapper from "../../components/layout/page-wrapper";


export const metadata = {
  title: "Dashboard - Softpire",
  description: "Admin dashboard",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Navbar />
            <main className="p-6 overflow-auto">
              <PageWrapper>{children}</PageWrapper>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
