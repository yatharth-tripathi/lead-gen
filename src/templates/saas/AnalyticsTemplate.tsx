"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  CreditCard,
  Settings,
  Calendar,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Eye,
  MousePointerClick,
  Clock,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, active: false },
  { label: "Users", icon: Users, active: false },
  { label: "Analytics", icon: BarChart3, active: true },
  { label: "Billing", icon: CreditCard, active: false },
  { label: "Settings", icon: Settings, active: false },
];

const DATE_RANGES = ["Last 7 days", "Last 30 days", "Last 90 days", "This year", "Custom"];

const METRICS = [
  { label: "Page Views", value: "184,293", change: "+14.2%", trending: "up" as const, icon: Eye, color: "bg-blue-500" },
  { label: "Click-Through Rate", value: "3.8%", change: "+0.6%", trending: "up" as const, icon: MousePointerClick, color: "bg-emerald-500" },
  { label: "Avg. Session Duration", value: "4m 32s", change: "-12s", trending: "down" as const, icon: Clock, color: "bg-amber-500" },
  { label: "Conversion Rate", value: "2.4%", change: "+0.3%", trending: "up" as const, icon: ArrowUpRight, color: "bg-violet-500" },
];

const BAR_DATA = [
  { label: "Mon", value: 65 },
  { label: "Tue", value: 82 },
  { label: "Wed", value: 74 },
  { label: "Thu", value: 91 },
  { label: "Fri", value: 88 },
  { label: "Sat", value: 42 },
  { label: "Sun", value: 38 },
];

const FEATURES_USAGE = [
  { feature: "Dashboard Overview", views: "12,483", engagement: 94, trend: "+5.2%" },
  { feature: "Report Builder", views: "8,291", engagement: 87, trend: "+12.8%" },
  { feature: "Team Collaboration", views: "7,104", engagement: 82, trend: "+3.1%" },
  { feature: "API Integrations", views: "5,872", engagement: 76, trend: "-1.4%" },
  { feature: "File Manager", views: "4,938", engagement: 71, trend: "+8.6%" },
  { feature: "Notification Center", views: "4,201", engagement: 68, trend: "+2.0%" },
  { feature: "User Settings", views: "3,847", engagement: 63, trend: "-0.8%" },
  { feature: "Billing Portal", views: "2,195", engagement: 55, trend: "+1.3%" },
];

const TRAFFIC_SOURCES = [
  { source: "Direct", percentage: 38, color: "bg-indigo-500" },
  { source: "Organic Search", percentage: 28, color: "bg-emerald-500" },
  { source: "Social Media", percentage: 18, color: "bg-amber-500" },
  { source: "Email", percentage: 11, color: "bg-pink-500" },
  { source: "Referral", percentage: 5, color: "bg-cyan-500" },
];

export default function AnalyticsTemplate() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dateRange, setDateRange] = useState("Last 30 days");
  const maxBar = Math.max(...BAR_DATA.map((d) => d.value));

  return (
    <div className="min-h-screen bg-gray-50">
      <PrototypeBanner />
      <PrototypeWatermark />

      <div className="flex">
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 mt-[40px] w-64 transform bg-gray-900 transition-transform duration-200 lg:translate-x-0 lg:static lg:inset-auto ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-800">
              <div className="h-8 w-8 rounded-lg bg-indigo-500 flex items-center justify-center">
                <LayoutDashboard className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">Acme SaaS</span>
              <button className="ml-auto lg:hidden text-gray-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    item.active ? "bg-indigo-600 text-white" : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                  }`}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="border-t border-gray-800 p-4">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-semibold text-white">JD</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">Jane Doe</p>
                  <p className="text-xs text-gray-500 truncate">jane@acme.com</p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-500 shrink-0" />
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0">
          <header className="sticky top-[40px] z-30 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100" onClick={() => setSidebarOpen(true)}>
                  <Menu className="h-5 w-5 text-gray-600" />
                </button>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Analytics</h1>
                  <p className="text-sm text-gray-500">Track product performance and user behavior</p>
                </div>
              </div>
              {/* Date range selector */}
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="appearance-none rounded-lg border border-gray-200 bg-white pl-9 pr-8 py-2.5 text-sm font-medium text-gray-700 shadow-sm focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                >
                  {DATE_RANGES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            {/* Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {METRICS.map((m) => (
                <div key={m.label} className="rounded-xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500 font-medium">{m.label}</p>
                      <p className="mt-1 text-2xl font-bold text-gray-900">{m.value}</p>
                    </div>
                    <div className={`${m.color} rounded-lg p-2.5 text-white`}>
                      <m.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-sm">
                    {m.trending === "up" ? (
                      <TrendingUp className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`font-medium ${m.trending === "up" ? "text-emerald-600" : "text-red-600"}`}>
                      {m.change}
                    </span>
                    <span className="text-gray-400">vs previous period</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bar Chart + Traffic Sources */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Bar Chart */}
              <div className="xl:col-span-2 rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Daily Active Users</h2>
                    <p className="text-sm text-gray-500">Unique sessions per day this week</p>
                  </div>
                </div>
                <div className="flex items-end gap-3 h-56">
                  {BAR_DATA.map((d) => (
                    <div key={d.label} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-medium text-gray-600">{d.value}%</span>
                      <div className="w-full flex justify-center">
                        <div
                          className="w-full max-w-[48px] rounded-t-lg bg-gradient-to-t from-indigo-600 to-indigo-400 hover:from-indigo-700 hover:to-indigo-500 transition-colors cursor-pointer"
                          style={{ height: `${(d.value / maxBar) * 180}px` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500 font-medium">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Traffic Sources */}
              <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900 mb-1">Traffic Sources</h2>
                <p className="text-sm text-gray-500 mb-5">Where your users come from</p>

                {/* Stacked bar */}
                <div className="flex rounded-full overflow-hidden h-3 mb-5">
                  {TRAFFIC_SOURCES.map((s) => (
                    <div key={s.source} className={`${s.color}`} style={{ width: `${s.percentage}%` }} />
                  ))}
                </div>

                <div className="space-y-3">
                  {TRAFFIC_SOURCES.map((s) => (
                    <div key={s.source} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`h-3 w-3 rounded-full ${s.color}`} />
                        <span className="text-sm text-gray-700">{s.source}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{s.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Features Table */}
            <div className="rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Top Features Usage</h2>
                <p className="text-sm text-gray-500">Most used features ranked by page views</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">#</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Feature</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Views</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500 hidden sm:table-cell">Engagement</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {FEATURES_USAGE.map((f, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-gray-400">{i + 1}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{f.feature}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{f.views}</td>
                        <td className="px-6 py-4 hidden sm:table-cell">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-24 rounded-full bg-gray-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-indigo-500"
                                style={{ width: `${f.engagement}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-500">{f.engagement}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-0.5 text-sm font-medium ${
                              f.trend.startsWith("+") ? "text-emerald-600" : "text-red-500"
                            }`}
                          >
                            {f.trend.startsWith("+") ? (
                              <TrendingUp className="h-3.5 w-3.5" />
                            ) : (
                              <TrendingDown className="h-3.5 w-3.5" />
                            )}
                            {f.trend}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
