"use client";

import DashboardLayout from "@/app/dashboard/layout";
import { MapPin, Truck, CheckCircle } from "lucide-react";

const dispatchOrders = [
  { id: "ORD-001", destination: "Mumbai", truck: "MH-01-AB-1234", driver: "Rajesh Singh", eta: "2 hours", status: "On Way" },
  { id: "ORD-002", destination: "Pune", truck: "MH-02-CD-5678", driver: "Amit Patel", eta: "4 hours", status: "Pending" },
  { id: "ORD-003", destination: "Nagpur", truck: "MH-03-EF-9012", driver: "Vikram Kumar", eta: "Delivered", status: "Completed" },
];

export default function DispatchPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dispatch</h1>
          <p className="text-gray-600">Manage deliveries and truck allocation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">Pending Deliveries</p>
            <p className="text-3xl font-bold text-blue-600">8</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">On Route</p>
            <p className="text-3xl font-bold text-orange-600">5</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">Completed Today</p>
            <p className="text-3xl font-bold text-green-600">12</p>
          </div>
        </div>

        {/* Dispatch List */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Order</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Destination</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Truck</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Driver</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">ETA</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {dispatchOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-blue-600">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 flex items-center gap-2">
                      <MapPin size={16} className="text-gray-400" /> {order.destination}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 flex items-center gap-2">
                      <Truck size={16} className="text-gray-400" /> {order.truck}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.driver}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.eta}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${order.status === "Completed" ? "bg-green-100 text-green-800" : order.status === "On Way" ? "bg-blue-100 text-blue-800" : "bg-yellow-100 text-yellow-800"}`}>
                        {order.status === "Completed" && <CheckCircle size={14} />}
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
