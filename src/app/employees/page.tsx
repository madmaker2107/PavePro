"use client";

import DashboardLayout from "@/app/dashboard/layout";
import { Plus, Mail, Phone } from "lucide-react";

const employees = [
  { id: "EMP-001", name: "Rajesh Singh", role: "Production Manager", department: "Production", status: "Active" },
  { id: "EMP-002", name: "Priya Verma", role: "Sales Manager", department: "Sales", status: "Active" },
  { id: "EMP-003", name: "Amit Patel", role: "Accountant", department: "Accounts", status: "Active" },
  { id: "EMP-004", name: "Vikram Kumar", role: "Dispatch Manager", department: "Logistics", status: "Active" },
  { id: "EMP-005", name: "Sarah Khan", role: "HR Manager", department: "Human Resources", status: "Active" },
];

export default function EmployeesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Employees</h1>
            <p className="text-gray-600">Manage workforce and payroll</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={18} />
            <span>Add Employee</span>
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">Total Employees</p>
            <p className="text-3xl font-bold text-blue-600">45</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">Present Today</p>
            <p className="text-3xl font-bold text-green-600">42</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">On Leave</p>
            <p className="text-3xl font-bold text-orange-600">3</p>
          </div>
        </div>

        {/* Employee List */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{emp.name}</p>
                        <p className="text-xs text-gray-500">{emp.id}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{emp.role}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{emp.department}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        {emp.status}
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
