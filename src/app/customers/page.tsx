"use client";

import { mockCustomers } from "@/lib/mock-data";
import { Plus, Search, Mail, Phone } from "lucide-react";
import DashboardLayout from "@/app/dashboard/layout";

export default function CustomersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
            <p className="text-gray-600">Manage customer accounts and ledgers</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={18} />
            <span>Add Customer</span>
          </button>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search customers by name, phone, or GST..."
            className="flex-1 outline-none text-sm"
          />
        </div>

        {/* Customers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockCustomers.map((customer) => (
            <div key={customer.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{customer.name}</h3>
                  <p className="text-sm text-gray-500">{customer.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${customer.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}>
                  {customer.status}
                </span>
              </div>

              {/* Customer Details */}
              <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={16} />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={16} />
                  <span>{customer.email}</span>
                </div>
                <p className="text-sm text-gray-600">GST: {customer.gst}</p>
                <p className="text-sm text-gray-600">Address: {customer.address}</p>
              </div>

              {/* Financial Info */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Outstanding</p>
                  <p className="text-lg font-bold text-red-600">₹{customer.outstanding.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Credit Limit</p>
                  <p className="text-lg font-bold text-blue-600">₹{customer.creditLimit.toLocaleString()}</p>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm">
                View Ledger
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
