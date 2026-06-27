"use client";

import { mockOrders } from "@/lib/mock-data";
import { Plus, Search } from "lucide-react";
import DashboardLayout from "@/app/dashboard/layout";

export default function OrdersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
            <p className="text-gray-600">Manage and track all customer orders</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={18} />
            <span>Create Order</span>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search orders, customers..."
            className="flex-1 outline-none text-sm"
          />
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none">
            <option>All Status</option>
            <option>Pending</option>
            <option>Production</option>
            <option>Dispatch</option>
          </select>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-blue-600">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.product}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.quantity.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">₹{order.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === "Pending" ? "bg-yellow-100 text-yellow-800" : order.status === "Production" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button className="text-blue-600 hover:text-blue-700 font-medium">View</button>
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
