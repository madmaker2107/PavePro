"use client";

import DashboardLayout from "@/app/dashboard/layout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Plus } from "lucide-react";

const productionData = [
  { date: "Mon", target: 10000, actual: 9800, rejected: 200 },
  { date: "Tue", target: 10000, actual: 10200, rejected: 150 },
  { date: "Wed", target: 10000, actual: 9600, rejected: 280 },
  { date: "Thu", target: 10000, actual: 10500, rejected: 120 },
  { date: "Fri", target: 10000, actual: 10100, rejected: 190 },
];

export default function ProductionPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Production</h1>
            <p className="text-gray-600">Monitor production performance and targets</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={18} />
            <span>New Order</span>
          </button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">Weekly Target</p>
            <p className="text-3xl font-bold text-gray-900">50,000 pcs</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">Produced</p>
            <p className="text-3xl font-bold text-green-600">50,200 pcs</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">Rejection Rate</p>
            <p className="text-3xl font-bold text-orange-600">0.94%</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Daily Production vs Target</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="target" fill="#E5E7EB" name="Target" />
              <Bar dataKey="actual" fill="#3B82F6" name="Actual" />
              <Bar dataKey="rejected" fill="#EF4444" name="Rejected" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
