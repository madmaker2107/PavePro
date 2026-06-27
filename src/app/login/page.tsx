"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { mockUsers } from "@/lib/mock-data";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (mockUsers[email] && mockUsers[email].password === password) {
      localStorage.setItem("user", JSON.stringify(mockUsers[email].user));
      router.push("/dashboard");
    } else {
      setError("Invalid email or password");
    }
    setLoading(false);
  };

  const bgClass = isDark ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 to-indigo-100";
  const cardBg = isDark ? "bg-gray-800" : "bg-white";
  const textPrimary = isDark ? "text-white" : "text-gray-900";
  const textSecondary = isDark ? "text-gray-400" : "text-gray-600";
  const inputBg = isDark ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "border-gray-200 bg-white text-gray-900 placeholder-gray-400";

  return (
    <div className={`min-h-screen flex items-center justify-center ${bgClass}`}>
      <button
        onClick={() => setIsDark(!isDark)}
        className={`fixed top-6 right-6 p-2 rounded-lg transition-colors ${isDark ? "bg-gray-800 text-yellow-400" : "bg-white text-gray-600 hover:bg-gray-100"}`}
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className="w-full max-w-md px-6">
        <div className={`rounded-2xl shadow-2xl p-8 ${cardBg}`}>
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              FE
            </div>
            <h1 className={`text-3xl font-bold ${textPrimary} mb-2`}>Factory ERP</h1>
            <p className={`text-sm ${textSecondary}`}>Manufacturing Management System</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@factoryerp.com"
                className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputBg}`}
              />
              <p className="text-xs text-gray-500 mt-1">Try: admin@factoryerp.com or sales@factoryerp.com</p>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputBg}`}
              />
              <p className="text-xs text-gray-500 mt-1">Password: admin123 or sales123</p>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>Remember me</span>
              </label>
              <button type="button" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className={`mt-6 p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-blue-50"}`}>
            <p className={`text-xs ${isDark ? "text-gray-300" : "text-gray-600"}`}>Demo Credentials</p>
            <p className={`text-sm font-semibold ${isDark ? "text-blue-400" : "text-blue-600"} mt-1`}>
              Admin: admin@factoryerp.com
            </p>
            <p className={`text-sm font-semibold ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>
              Sales: sales@factoryerp.com
            </p>
          </div>
        </div>

        <p className={`text-center text-sm mt-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Professional ERP Software for Manufacturing Companies
        </p>
      </div>
    </div>
  );
}
