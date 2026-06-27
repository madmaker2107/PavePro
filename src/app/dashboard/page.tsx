"use client";

import { dashboardKPIs, mockOrders } from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, ShoppingCart, Users, Box, Truck } from "lucide-react";

const monthlyData = [
  { month: "Jan", sales: 4000, profit: 2400 },
  { month: "Feb", sales: 3000, profit: 1398 },
  { month: "Mar", sales: 2000, profit: 9800 },
  { month: "Apr", sales: 2780, profit: 3908 },
  { month: "May", sales: 1890, profit: 4800 },
  { month: "Jun", sales: 2390, profit: 3800 },
];

const productData = [
  { name: "Paver Block", value: 45 },
  { name: "Chequered Tile", value: 30 },
  { name: "Hollow Block", value: 15 },
  { name: "Kerbstone", value: 10 },
];

const COLORS = ["#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B"];

function KPICard({ label, value, change, icon: Icon, trend }: any) {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-gray-600">{label}</p>
        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
          <Icon size={20} />
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900 mb-2">{value}</p>
      <p className={`text-sm font-semibold flex items-center gap-1 ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
        {trend === "up" ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        {change}
      </p>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="Today's Sales" value={dashboardKPIs.todaysSales.value} change={dashboardKPIs.todaysSales.change} icon={ShoppingCart} trend="up" />
        <KPICard label="Monthly Sales" value={dashboardKPIs.monthlySales.value} change={dashboardKPIs.monthlySales.change} icon={TrendingUp} trend="up" />
        <KPICard label="Outstanding" value={dashboardKPIs.outstandingAmount.value} change={dashboardKPIs.outstandingAmount.change} icon={Users} trend="down" />
        <KPICard label="Pending Orders" value={dashboardKPIs.pendingOrders.value} change={dashboardKPIs.pendingOrders.change} icon={Box} trend="down" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales and Profit Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Sales & Profit Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Product Mix Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Product Mix</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={productData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name} ${value}%`} outerRadius={80} fill="#8884d8" dataKey="value">
                {productData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Product</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-blue-600">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{order.customer}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.product}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">₹{order.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === "Pending" ? "bg-yellow-100 text-yellow-800" : order.status === "Production" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}>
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
  );
}
