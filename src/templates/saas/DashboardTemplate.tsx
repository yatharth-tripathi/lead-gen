"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  CreditCard,
  Settings,
  Bell,
  Search,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  UserCheck,
  DollarSign,
  Smile,
  Activity,
  Plus,
  Download,
  RefreshCw,
  Menu,
  X,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Users", icon: Users, active: false },
  { label: "Analytics", icon: BarChart3, active: false },
  { label: "Billing", icon: CreditCard, active: false },
  { label: "Settings", icon: Settings, active: false },
];

const KPI_CARDS = [
  {
    label: "Monthly Recurring Revenue",
    value: "$48,290",
    change: "+12.5%",
    trending: "up" as const,
    icon: DollarSign,
    color: "bg-emerald-500",
  },
  {
    label: "Active Users",
    value: "2,847",
    change: "+8.2%",
    trending: "up" as const,
    icon: UserCheck,
    color: "bg-blue-500",
  },
  {
    label: "Churn Rate",
    value: "2.4%",
    change: "-0.3%",
    trending: "down" as const,
    icon: Activity,
    color: "bg-amber-500",
  },
  {
    label: "Net Promoter Score",
    value: "72",
    change: "+4",
    trending: "up" as const,
    icon: Smile,
    color: "bg-violet-500",
  },
];

const CHART_DATA = [35, 48, 42, 55, 50, 68, 62, 75, 70, 82, 78, 90];
const CHART_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const RECENT_ACTIVITY = [
  {
    user: "Sarah Chen",
    action: "Upgraded to Pro plan",
    time: "2 min ago",
    avatar: "SC",
    color: "bg-indigo-500",
  },
  {
    user: "Marcus Rivera",
    action: "Created new project workspace",
    time: "18 min ago",
    avatar: "MR",
    color: "bg-emerald-500",
  },
  {
    user: "Emily Watson",
    action: "Invited 3 team members",
    time: "45 min ago",
    avatar: "EW",
    color: "bg-pink-500",
  },
  {
    user: "David Park",
    action: "Generated monthly report",
    time: "1 hr ago",
    avatar: "DP",
    color: "bg-amber-500",
  },
  {
    user: "Lisa Thompson",
    action: "Updated billing information",
    time: "2 hrs ago",
    avatar: "LT",
    color: "bg-blue-500",
  },
  {
    user: "James Mitchell",
    action: "Integrated Slack webhook",
    time: "3 hrs ago",
    avatar: "JM",
    color: "bg-violet-500",
  },
];

export default function DashboardTemplate() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const maxVal = Math.max(...CHART_DATA);

  return (
    <div className="min-h-screen bg-gray-50">
      <PrototypeBanner />
      <PrototypeWatermark />

      <div className="flex">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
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
              <button
                className="ml-auto lg:hidden text-gray-400 hover:text-white"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    item.active
                      ? "bg-indigo-600 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                  }`}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="border-t border-gray-800 p-4">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-semibold text-white">
                  JD
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    Jane Doe
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    jane@acme.com
                  </p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-500 shrink-0" />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {/* Header */}
          <header className="sticky top-[40px] z-30 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100"
                  onClick={() => setSidebarOpen(true)}
                >
                  <Menu className="h-5 w-5 text-gray-600" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500">
                  <Search className="h-4 w-4" />
                  <span>Search...</span>
                  <kbd className="ml-2 rounded border border-gray-300 bg-white px-1.5 py-0.5 text-xs text-gray-400">
                    /
                  </kbd>
                </div>
                <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <Bell className="h-5 w-5 text-gray-600" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
                </button>
              </div>
            </div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {KPI_CARDS.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500 font-medium">
                        {kpi.label}
                      </p>
                      <p className="mt-1 text-2xl font-bold text-gray-900">
                        {kpi.value}
                      </p>
                    </div>
                    <div
                      className={`${kpi.color} rounded-lg p-2.5 text-white`}
                    >
                      <kpi.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-sm">
                    {kpi.trending === "up" ? (
                      <TrendingUp className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-emerald-500" />
                    )}
                    <span className="font-medium text-emerald-600">
                      {kpi.change}
                    </span>
                    <span className="text-gray-400">vs last month</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chart + Activity */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Revenue Chart */}
              <div className="xl:col-span-2 rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Revenue Overview
                    </h2>
                    <p className="text-sm text-gray-500">
                      Monthly recurring revenue trend
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                      12 months
                    </button>
                    <button className="rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-100 transition-colors">
                      YTD
                    </button>
                  </div>
                </div>

                {/* CSS-only line chart */}
                <div className="relative h-56">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {[100, 75, 50, 25, 0].map((val) => (
                      <div key={val} className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 w-8 text-right shrink-0">
                          {val}k
                        </span>
                        <div className="flex-1 border-t border-dashed border-gray-100" />
                      </div>
                    ))}
                  </div>

                  {/* Bars */}
                  <div className="absolute bottom-0 left-10 right-0 flex items-end justify-between h-48 px-1">
                    {CHART_DATA.map((val, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center gap-1 flex-1"
                      >
                        <div
                          className="w-full max-w-[32px] rounded-t-md bg-gradient-to-t from-indigo-600 to-indigo-400 transition-all duration-500 hover:from-indigo-700 hover:to-indigo-500"
                          style={{
                            height: `${(val / maxVal) * 100}%`,
                          }}
                        />
                        <span className="text-[10px] text-gray-400 mt-1">
                          {CHART_LABELS[i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Recent Activity
                  </h2>
                  <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                    View all
                  </button>
                </div>
                <div className="space-y-4">
                  {RECENT_ACTIVITY.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div
                        className={`${item.color} h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold text-white`}
                      >
                        {item.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">
                          <span className="font-medium">{item.user}</span>
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {item.action}
                        </p>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0 whitespace-nowrap">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Actions
              </h2>
              <div className="flex flex-wrap gap-3">
                <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                  <Plus className="h-4 w-4" />
                  Invite User
                </button>
                <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors">
                  <Download className="h-4 w-4" />
                  Export Report
                </button>
                <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors">
                  <RefreshCw className="h-4 w-4" />
                  Sync Data
                </button>
                <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors">
                  <BarChart3 className="h-4 w-4" />
                  View Analytics
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
