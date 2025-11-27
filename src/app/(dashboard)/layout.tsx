import React from "react";
import "../global.css"; // now it works because layout.tsx is at the same level as globals.css
import Sidebar from "../../components/layout/sidebar";
import Navbar from "../../components/layout/navbar";
import PageWrapper from "../../components/layout/page-wrapper";


export const metadata = {
  title: "Dashboard - Softpire",
  description: "Softpire minimal dashboard",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
   <div className="flex">
  <Sidebar />
  <div className="flex-1 flex flex-col min-h-screen">
    <Navbar />
    <PageWrapper>{children}</PageWrapper>
  </div>
</div>
  );
}