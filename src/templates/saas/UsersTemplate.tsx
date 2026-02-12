"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  CreditCard,
  Settings,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  MoreHorizontal,
  Mail,
  Shield,
  Check,
  X,
  Menu,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, active: false },
  { label: "Users", icon: Users, active: true },
  { label: "Analytics", icon: BarChart3, active: false },
  { label: "Billing", icon: CreditCard, active: false },
  { label: "Settings", icon: Settings, active: false },
];

type UserStatus = "Active" | "Invited" | "Inactive";
type UserRole = "Admin" | "Editor" | "Viewer" | "Owner";

interface MockUser {
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastActive: string;
  avatar: string;
  color: string;
}

const USERS: MockUser[] = [
  { name: "Jane Doe", email: "jane@acme.com", role: "Owner", status: "Active", lastActive: "Just now", avatar: "JD", color: "bg-indigo-500" },
  { name: "Sarah Chen", email: "sarah.chen@acme.com", role: "Admin", status: "Active", lastActive: "5 min ago", avatar: "SC", color: "bg-pink-500" },
  { name: "Marcus Rivera", email: "marcus.r@acme.com", role: "Editor", status: "Active", lastActive: "1 hr ago", avatar: "MR", color: "bg-emerald-500" },
  { name: "Emily Watson", email: "emily.w@acme.com", role: "Editor", status: "Active", lastActive: "2 hrs ago", avatar: "EW", color: "bg-amber-500" },
  { name: "David Park", email: "david.park@acme.com", role: "Viewer", status: "Active", lastActive: "4 hrs ago", avatar: "DP", color: "bg-blue-500" },
  { name: "Lisa Thompson", email: "lisa.t@acme.com", role: "Admin", status: "Active", lastActive: "Yesterday", avatar: "LT", color: "bg-violet-500" },
  { name: "James Mitchell", email: "james.m@acme.com", role: "Viewer", status: "Invited", lastActive: "N/A", avatar: "JM", color: "bg-cyan-500" },
  { name: "Priya Sharma", email: "priya.s@acme.com", role: "Editor", status: "Invited", lastActive: "N/A", avatar: "PS", color: "bg-rose-500" },
  { name: "Tom Anderson", email: "tom.a@acme.com", role: "Viewer", status: "Inactive", lastActive: "2 weeks ago", avatar: "TA", color: "bg-gray-500" },
  { name: "Rachel Kim", email: "rachel.k@acme.com", role: "Editor", status: "Active", lastActive: "3 hrs ago", avatar: "RK", color: "bg-teal-500" },
];

const statusStyles: Record<UserStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Invited: "bg-amber-50 text-amber-700 border-amber-200",
  Inactive: "bg-gray-50 text-gray-500 border-gray-200",
};

const roleIcons: Record<UserRole, React.ReactNode> = {
  Owner: <Shield className="h-3.5 w-3.5 text-indigo-500" />,
  Admin: <Shield className="h-3.5 w-3.5 text-amber-500" />,
  Editor: <Check className="h-3.5 w-3.5 text-emerald-500" />,
  Viewer: <Check className="h-3.5 w-3.5 text-gray-400" />,
};

export default function UsersTemplate() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<string>("All");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [currentPage] = useState(1);

  const filtered = USERS.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "All" || u.role === filterRole;
    const matchesStatus = filterStatus === "All" || u.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <PrototypeBanner />
      <PrototypeWatermark />

      <div className="flex">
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
              <button className="ml-auto lg:hidden text-gray-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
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
                  <h1 className="text-xl font-bold text-gray-900">Users</h1>
                  <p className="text-sm text-gray-500">{USERS.length} total members</p>
                </div>
              </div>
              <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Invite User</span>
              </button>
            </div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8">
            {/* Filters */}
            <div className="mb-6 rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <select
                      value={filterRole}
                      onChange={(e) => setFilterRole(e.target.value)}
                      className="appearance-none rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-8 py-2.5 text-sm text-gray-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="All">All Roles</option>
                      <option value="Owner">Owner</option>
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="appearance-none rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 py-2.5 text-sm text-gray-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="All">All Status</option>
                      <option value="Active">Active</option>
                      <option value="Invited">Invited</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">User</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Role</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500 hidden md:table-cell">Last Active</th>
                      <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500 w-12"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filtered.map((user, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`${user.color} h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold text-white`}>
                              {user.avatar}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                              <p className="text-sm text-gray-500 truncate flex items-center gap-1">
                                <Mail className="h-3 w-3 shrink-0" />
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700">
                            {roleIcons[user.role]}
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[user.status]}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">
                          {user.lastActive}
                        </td>
                        <td className="px-6 py-4">
                          <button className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-gray-100 px-6 py-4">
                <p className="text-sm text-gray-500">
                  Showing <span className="font-medium text-gray-700">1-{filtered.length}</span> of{" "}
                  <span className="font-medium text-gray-700">24</span> users
                </p>
                <div className="flex items-center gap-1">
                  <button className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition-colors" disabled>
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  {[1, 2, 3].map((page) => (
                    <button
                      key={page}
                      className={`h-8 w-8 rounded-lg text-sm font-medium transition-colors ${
                        page === currentPage
                          ? "bg-indigo-600 text-white"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
