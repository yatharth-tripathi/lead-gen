"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  MessageCircle,
  Settings,
  DollarSign,
  TrendingUp,
  Eye,
  Star,
  ChevronDown,
  Plus,
  MoreHorizontal,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Menu,
  X,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const SELLER_NAV = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Listings", icon: Package, active: false },
  { label: "Orders", icon: ShoppingCart, active: false },
  { label: "Messages", icon: MessageCircle, active: false, badge: 3 },
  { label: "Settings", icon: Settings, active: false },
];

const EARNINGS_CARDS = [
  { label: "Total Earnings", value: "$12,840", change: "+18.4%", trending: "up" as const, period: "This month", icon: DollarSign, color: "bg-emerald-500" },
  { label: "Pending Payouts", value: "$2,350", change: "$1,200 processing", trending: "neutral" as const, period: "Next payout: Feb 15", icon: DollarSign, color: "bg-amber-500" },
  { label: "Profile Views", value: "3,247", change: "+24.1%", trending: "up" as const, period: "This month", icon: Eye, color: "bg-blue-500" },
  { label: "Average Rating", value: "4.9", change: "+0.1", trending: "up" as const, period: "87 reviews", icon: Star, color: "bg-violet-500" },
];

const ACTIVE_LISTINGS = [
  { title: "Professional Kitchen Renovation", price: "$8,500", views: 1247, inquiries: 18, status: "Active", daysListed: 12 },
  { title: "Bathroom Remodel — Full Package", price: "$6,200", views: 834, inquiries: 11, status: "Active", daysListed: 8 },
  { title: "Custom Cabinet Installation", price: "$3,400", views: 562, inquiries: 7, status: "Active", daysListed: 15 },
  { title: "Interior Painting — Per Room", price: "$450", views: 2103, inquiries: 34, status: "Boosted", daysListed: 5 },
  { title: "Hardwood Floor Refinishing", price: "$2,800", views: 391, inquiries: 4, status: "Paused", daysListed: 22 },
];

const RECENT_ORDERS = [
  { id: "#ORD-2847", buyer: "Sarah Chen", item: "Kitchen Renovation", amount: "$9,200", status: "In Progress", date: "Feb 8, 2026", avatar: "SC", color: "bg-pink-500" },
  { id: "#ORD-2841", buyer: "Marcus Rivera", item: "Bathroom Remodel", amount: "$6,800", status: "Completed", date: "Feb 5, 2026", avatar: "MR", color: "bg-emerald-500" },
  { id: "#ORD-2835", buyer: "Emily Watson", item: "Cabinet Installation", amount: "$3,600", status: "Pending Review", date: "Feb 2, 2026", avatar: "EW", color: "bg-amber-500" },
  { id: "#ORD-2829", buyer: "David Park", item: "Interior Painting (3 rooms)", amount: "$1,350", status: "Completed", date: "Jan 28, 2026", avatar: "DP", color: "bg-blue-500" },
];

const MESSAGES_PREVIEW = [
  { from: "Lisa Thompson", message: "Hi! I'm interested in the kitchen renovation. Do you have availability next month?", time: "10 min ago", unread: true, avatar: "LT", color: "bg-violet-500" },
  { from: "James Mitchell", message: "Great work on the bathroom! Would love to discuss a follow-up project.", time: "2 hrs ago", unread: true, avatar: "JM", color: "bg-cyan-500" },
  { from: "Priya Sharma", message: "Thanks for the quote. I'll discuss with my partner and get back to you.", time: "5 hrs ago", unread: false, avatar: "PS", color: "bg-rose-500" },
];

const statusStyles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Boosted: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Paused: "bg-gray-50 text-gray-500 border-gray-200",
  "In Progress": "bg-blue-50 text-blue-700 border-blue-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Pending Review": "bg-amber-50 text-amber-700 border-amber-200",
};

export default function SellerDashboardTemplate() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
                <Package className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Market<span className="text-indigo-400">Hub</span>
              </span>
              <button className="ml-auto lg:hidden text-gray-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-4 py-4">
              <div className="rounded-lg bg-gray-800 p-3 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold text-white">
                  HP
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">HomeWorks Pro</p>
                  <p className="text-xs text-emerald-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block" />
                    Seller Account
                  </p>
                </div>
              </div>
            </div>

            <nav className="flex-1 px-3 space-y-1">
              {SELLER_NAV.map((item) => (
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
                  {item.badge && (
                    <span className="ml-auto h-5 w-5 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>

            <div className="border-t border-gray-800 p-4">
              <button className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                <Plus className="h-4 w-4" />
                New Listing
              </button>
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
                  <h1 className="text-xl font-bold text-gray-900">Seller Dashboard</h1>
                  <p className="text-sm text-gray-500">Welcome back, HomeWorks Pro</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <Bell className="h-5 w-5 text-gray-600" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
                </button>
                <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">New Listing</span>
                </button>
              </div>
            </div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            {/* Earnings Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {EARNINGS_CARDS.map((card) => (
                <div key={card.label} className="rounded-xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500 font-medium">{card.label}</p>
                      <p className="mt-1 text-2xl font-bold text-gray-900">{card.value}</p>
                    </div>
                    <div className={`${card.color} rounded-lg p-2.5 text-white`}>
                      <card.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-sm">
                    {card.trending === "up" && <ArrowUpRight className="h-4 w-4 text-emerald-500" />}
                    <span className={`font-medium ${card.trending === "up" ? "text-emerald-600" : "text-gray-500"}`}>
                      {card.change}
                    </span>
                    <span className="text-gray-400">{card.period}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Active Listings Table */}
            <div className="rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Active Listings</h2>
                  <p className="text-sm text-gray-500">{ACTIVE_LISTINGS.length} listings</p>
                </div>
                <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                  Manage All <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Listing</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Price</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500 hidden sm:table-cell">Views</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500 hidden md:table-cell">Inquiries</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
                      <th className="px-6 py-3.5 w-12"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {ACTIVE_LISTINGS.map((listing, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-gray-900">{listing.title}</p>
                          <p className="text-xs text-gray-500">{listing.daysListed} days listed</p>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{listing.price}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 hidden sm:table-cell">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5 text-gray-400" />
                            {listing.views.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 hidden md:table-cell">
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-3.5 w-3.5 text-gray-400" />
                            {listing.inquiries}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[listing.status]}`}>
                            {listing.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <div className="rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
                  <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all</a>
                </div>
                <div className="divide-y divide-gray-100">
                  {RECENT_ORDERS.map((order, i) => (
                    <div key={i} className="px-6 py-4 flex items-center gap-3">
                      <div className={`${order.color} h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold text-white`}>
                        {order.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">{order.buyer}</p>
                          <span className="text-sm font-bold text-gray-900 shrink-0 ml-2">{order.amount}</span>
                        </div>
                        <div className="flex items-center justify-between mt-0.5">
                          <p className="text-xs text-gray-500 truncate">{order.item} &middot; {order.id}</p>
                          <span className={`shrink-0 ml-2 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusStyles[order.status]}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Messages Preview */}
              <div className="rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
                  <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all</a>
                </div>
                <div className="divide-y divide-gray-100">
                  {MESSAGES_PREVIEW.map((msg, i) => (
                    <div key={i} className={`px-6 py-4 flex items-start gap-3 ${msg.unread ? "bg-indigo-50/30" : ""}`}>
                      <div className={`${msg.color} h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold text-white`}>
                        {msg.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900">{msg.from}</p>
                          <span className="text-xs text-gray-400 shrink-0 ml-2">{msg.time}</span>
                        </div>
                        <p className="text-sm text-gray-500 truncate mt-0.5">{msg.message}</p>
                      </div>
                      {msg.unread && (
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
