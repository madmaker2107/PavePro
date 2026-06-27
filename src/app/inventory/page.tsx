"use client";

import { mockInventory } from "@/lib/mock-data";
import { AlertCircle, Plus } from "lucide-react";
import DashboardLayout from "@/app/dashboard/layout";

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Inventory</h1>
            <p className="text-gray-600">Track raw materials and finished goods</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={18} />
            <span>Stock In</span>
          </button>
        </div>

        {/* Inventory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockInventory.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-900">{item.product}</h3>
                  <p className="text-sm text-gray-500">{item.id}</p>
                </div>
                {item.status === "Low Stock" && (
                  <div className="bg-red-100 text-red-600 p-2 rounded-lg">
                    <AlertCircle size={18} />
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-600">Current Stock</p>
                    <p className="text-sm font-bold text-gray-900">{item.stock.toLocaleString()} {item.unit}</p>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.min((item.stock / (item.reorderLevel * 3)) * 100, 100)}%` }} />
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Reorder Level: <span className="font-semibold text-gray-900">{item.reorderLevel.toLocaleString()}</span>
                  </p>
                  <p className={`text-sm font-medium mt-2 ${item.status === "Low Stock" ? "text-red-600" : "text-green-600"}`}>
                    {item.status}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
