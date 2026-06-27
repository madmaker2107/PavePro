"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Home,
  ShoppingCart,
  Users,
  Factory,
  Box,
  Truck,
  DollarSign,
  BarChart3,
  Briefcase,
  Settings,
  Menu,
  X,
  LogOut,
  Moon,
  Sun,
  MessageSquare,
} from "lucide-react";

const navigationItems = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Orders", href: "/orders", icon: ShoppingCart },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Production", href: "/production", icon: Factory },
  { label: "Inventory", href: "/inventory", icon: Box },
  { label: "Dispatch", href: "/dispatch", icon: Truck },
  { label: "Accounts", href: "/accounts", icon: DollarSign },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Employees", href: "/employees", icon: Briefcase },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-40 md:hidden bg-white border border-gray-200 p-2 rounded-lg hover:bg-gray-50"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 overflow-y-auto transition-transform duration-300 z-30 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              FE
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900">Factory ERP</h1>
              <p className="text-xs text-gray-500">Management System</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 space-y-3 bg-white">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors">
            <MessageSquare size={18} />
            <span className="text-sm font-medium">AI Assistant</span>
          </button>
        </div>
      </aside>

      {/* Main content shift */}
      {isMobile && isOpen && <div className="fixed inset-0 bg-black/50 z-20" onClick={() => setIsOpen(false)} />}
    </>
  );
}

export function Header() {
  const [isDark, setIsDark] = useState(false);
  const router = useRouter();

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-20">
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search orders, customers, invoices..."
          className="hidden md:block w-64 px-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="w-1 h-6 bg-gray-200" />
        <button onClick={() => router.push("/login")} className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors">
          <LogOut size={18} />
          <span className="text-sm font-medium hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
