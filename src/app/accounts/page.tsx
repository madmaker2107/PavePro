"use client";

import DashboardLayout from "@/app/dashboard/layout";
import { CreditCard, TrendingUp, TrendingDown } from "lucide-react";

const accountsData = [
  { name: "Current Assets", balance: 4800000, type: "Asset" },
  { name: "Fixed Assets", balance: 25000000, type: "Asset" },
  { name: "Current Liabilities", balance: 3200000, type: "Liability" },
  { name: "Revenue", balance: 15000000, type: "Income" },
  { name: "Operating Expenses", balance: 2500000, type: "Expense" },
];

export default function AccountsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Accounts</h1>
          <p className="text-gray-600">Financial management and chart of accounts</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-2">Total Assets</p>
                <p className="text-3xl font-bold text-blue-600">₹29.8L</p>
              </div>
              <CreditCard className="text-blue-200" size={40} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-2">Total Liabilities</p>
                <p className="text-3xl font-bold text-red-600">₹3.2L</p>
              </div>
              <TrendingDown className="text-red-200" size={40} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-2">Net Worth</p>
                <p className="text-3xl font-bold text-green-600">₹26.6L</p>
              </div>
              <TrendingUp className="text-green-200" size={40} />
            </div>
          </div>
        </div>

        {/* Chart of Accounts */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-900">Chart of Accounts</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Account Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Type</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600">Balance</th>
                </tr>
              </thead>
              <tbody>
                {accountsData.map((account) => (
                  <tr key={account.name} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{account.name}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${account.type === "Asset" ? "bg-blue-100 text-blue-800" : account.type === "Liability" ? "bg-red-100 text-red-800" : account.type === "Income" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}>
                        {account.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900 text-right">₹{(account.balance / 100000).toFixed(1)}L</td>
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
