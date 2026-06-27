"use client";

import { ReactNode } from "react";
import { Sidebar, Header } from "@/components/layout";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="md:ml-64 mt-16 p-6">{children}</main>
    </div>
  );
}
