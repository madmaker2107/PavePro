"use client";

import DashboardLayout from "@/app/dashboard/layout";
import { Download, FileText } from "lucide-react";

const reports = [
  { name: "Sales Report", type: "Monthly", date: "Jun 2026", size: "2.4 MB" },
  { name: "GST Report", type: "Quarterly", date: "Q2 2026", size: "1.8 MB" },
  { name: "Profit & Loss", type: "Monthly", date: "Jun 2026", size: "3.1 MB" },
  { name: "Balance Sheet", type: "Monthly", date: "Jun 2026", size: "2.9 MB" },
  { name: "Inventory Report", type: "Weekly", date: "Week 26", size: "1.2 MB" },
];

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600">Generate and export business reports</p>
        </div>

        {/* Report Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((report) => (
            <div key={report.name} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{report.name}</h3>
                    <p className="text-xs text-gray-500">{report.type} Report</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <p className="text-sm text-gray-600">Period: <span className="font-semibold">{report.date}</span></p>
                <p className="text-sm text-gray-600">Size: <span className="font-semibold">{report.size}</span></p>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm">
                  <Download size={16} />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
