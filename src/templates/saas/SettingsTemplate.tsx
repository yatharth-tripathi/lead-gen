"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  CreditCard,
  Settings,
  ChevronDown,
  User,
  Shield,
  Bell,
  Key,
  Camera,
  Copy,
  Eye,
  EyeOff,
  Trash2,
  Plus,
  Check,
  Menu,
  X,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, active: false },
  { label: "Users", icon: Users, active: false },
  { label: "Analytics", icon: BarChart3, active: false },
  { label: "Billing", icon: CreditCard, active: false },
  { label: "Settings", icon: Settings, active: true },
];

const SETTINGS_TABS = [
  { label: "Profile", icon: User },
  { label: "Team", icon: Users },
  { label: "Billing", icon: CreditCard },
  { label: "API Keys", icon: Key },
  { label: "Notifications", icon: Bell },
];

const TEAM_MEMBERS = [
  { name: "Jane Doe", email: "jane@acme.com", role: "Owner", avatar: "JD", color: "bg-indigo-500" },
  { name: "Sarah Chen", email: "sarah.chen@acme.com", role: "Admin", avatar: "SC", color: "bg-pink-500" },
  { name: "Marcus Rivera", email: "marcus.r@acme.com", role: "Editor", avatar: "MR", color: "bg-emerald-500" },
  { name: "Emily Watson", email: "emily.w@acme.com", role: "Viewer", avatar: "EW", color: "bg-amber-500" },
];

const API_KEYS = [
  { name: "Production API Key", key: "sk_live_a1b2c3d4e5f6g7h8i9j0...", created: "Jan 15, 2026", lastUsed: "2 min ago" },
  { name: "Staging API Key", key: "sk_test_z9y8x7w6v5u4t3s2r1q0...", created: "Dec 3, 2025", lastUsed: "3 days ago" },
  { name: "Webhook Signing Secret", key: "whsec_m4n5o6p7q8r9s0t1u2v3...", created: "Nov 21, 2025", lastUsed: "1 hr ago" },
];

const NOTIFICATION_PREFS = [
  { label: "New user signups", description: "Get notified when a new user creates an account", email: true, push: true, slack: false },
  { label: "Subscription changes", description: "Alerts for plan upgrades, downgrades, and cancellations", email: true, push: true, slack: true },
  { label: "Usage alerts", description: "When usage approaches plan limits", email: true, push: false, slack: true },
  { label: "Security alerts", description: "Suspicious login attempts and security events", email: true, push: true, slack: true },
  { label: "Weekly digest", description: "Summary of key metrics and activity", email: true, push: false, slack: false },
  { label: "Product updates", description: "New features and platform announcements", email: false, push: false, slack: false },
];

export default function SettingsTemplate() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Profile");
  const [showKey, setShowKey] = useState<number | null>(null);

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
            <div className="flex items-center gap-3">
              <button className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100" onClick={() => setSidebarOpen(true)}>
                <Menu className="h-5 w-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Settings</h1>
                <p className="text-sm text-gray-500">Manage your account and preferences</p>
              </div>
            </div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8">
            {/* Settings Tabs */}
            <div className="mb-6 flex overflow-x-auto border-b border-gray-200 -mx-4 px-4 sm:mx-0 sm:px-0">
              {SETTINGS_TABS.map((tab) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(tab.label)}
                  className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.label
                      ? "border-indigo-600 text-indigo-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Profile Section */}
            {activeTab === "Profile" && (
              <div className="max-w-2xl space-y-6">
                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-5">Profile Information</h3>
                  <div className="flex items-center gap-5 mb-6">
                    <div className="relative">
                      <div className="h-20 w-20 rounded-full bg-indigo-500 flex items-center justify-center text-2xl font-bold text-white">
                        JD
                      </div>
                      <button className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors">
                        <Camera className="h-4 w-4 text-gray-600" />
                      </button>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Jane Doe</p>
                      <p className="text-sm text-gray-500">Owner at Acme Inc.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                      <input type="text" defaultValue="Jane" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                      <input type="text" defaultValue="Doe" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                      <input type="email" defaultValue="jane@acme.com" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Job Title</label>
                      <input type="text" defaultValue="Chief Product Officer" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Bio</label>
                      <textarea rows={3} defaultValue="Passionate about building products that delight users." className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 resize-none" />
                    </div>
                  </div>
                  <div className="mt-5 flex justify-end">
                    <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                      Save Changes
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Password</h3>
                  <p className="text-sm text-gray-500 mb-5">Update your password to keep your account secure</p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
                      <input type="password" placeholder="Enter current password" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
                      <input type="password" placeholder="Enter new password" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
                      <input type="password" placeholder="Confirm new password" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                  </div>
                  <div className="mt-5 flex justify-end">
                    <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                      Update Password
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Team Section */}
            {activeTab === "Team" && (
              <div className="max-w-3xl space-y-6">
                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Team Members</h3>
                      <p className="text-sm text-gray-500">{TEAM_MEMBERS.length} members in your organization</p>
                    </div>
                    <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                      <Plus className="h-4 w-4" />
                      Invite
                    </button>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {TEAM_MEMBERS.map((member, i) => (
                      <div key={i} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                        <div className="flex items-center gap-3">
                          <div className={`${member.color} h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold text-white`}>
                            {member.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{member.name}</p>
                            <p className="text-sm text-gray-500">{member.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <select
                              defaultValue={member.role}
                              className="appearance-none rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 py-1.5 text-sm text-gray-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                              disabled={member.role === "Owner"}
                            >
                              <option>Owner</option>
                              <option>Admin</option>
                              <option>Editor</option>
                              <option>Viewer</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                          </div>
                          {member.role !== "Owner" && (
                            <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Billing Section */}
            {activeTab === "Billing" && (
              <div className="max-w-3xl space-y-6">
                <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 shadow-lg text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-indigo-200">Current Plan</p>
                      <h3 className="mt-1 text-2xl font-bold">Pro Plan</h3>
                      <p className="mt-1 text-indigo-200">$49/month &middot; Billed annually</p>
                    </div>
                    <button className="rounded-lg bg-white/20 backdrop-blur-sm px-4 py-2 text-sm font-semibold text-white hover:bg-white/30 transition-colors">
                      Upgrade
                    </button>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-indigo-200">Users</p>
                      <p className="text-lg font-bold">10 / 25</p>
                    </div>
                    <div>
                      <p className="text-sm text-indigo-200">Storage</p>
                      <p className="text-lg font-bold">18 GB / 50 GB</p>
                    </div>
                    <div>
                      <p className="text-sm text-indigo-200">API Calls</p>
                      <p className="text-lg font-bold">42K / 100K</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Payment Method</h3>
                  <p className="text-sm text-gray-500 mb-5">Manage your payment information</p>
                  <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-16 rounded bg-gray-900 flex items-center justify-center text-xs font-bold text-white">VISA</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Visa ending in 4242</p>
                        <p className="text-sm text-gray-500">Expires 08/2027</p>
                      </div>
                    </div>
                    <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Edit</button>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Billing History</h3>
                  <p className="text-sm text-gray-500 mb-5">Download past invoices</p>
                  <div className="divide-y divide-gray-100">
                    {[
                      { date: "Feb 1, 2026", amount: "$49.00", status: "Paid" },
                      { date: "Jan 1, 2026", amount: "$49.00", status: "Paid" },
                      { date: "Dec 1, 2025", amount: "$49.00", status: "Paid" },
                    ].map((invoice, i) => (
                      <div key={i} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{invoice.date}</p>
                          <p className="text-sm text-gray-500">Pro Plan &middot; Monthly</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-gray-900">{invoice.amount}</span>
                          <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                            <Check className="h-3 w-3 mr-1" />
                            {invoice.status}
                          </span>
                          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">PDF</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* API Keys Section */}
            {activeTab === "API Keys" && (
              <div className="max-w-3xl space-y-6">
                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">API Keys</h3>
                      <p className="text-sm text-gray-500">Manage keys for API access</p>
                    </div>
                    <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                      <Plus className="h-4 w-4" />
                      Create Key
                    </button>
                  </div>

                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 mb-5">
                    <div className="flex items-start gap-2">
                      <Shield className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-amber-800">Keep your API keys secure</p>
                        <p className="text-sm text-amber-700 mt-0.5">Never share your API keys in publicly accessible areas such as GitHub or client-side code.</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {API_KEYS.map((apiKey, i) => (
                      <div key={i} className="rounded-lg border border-gray-200 p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{apiKey.name}</p>
                            <p className="text-xs text-gray-500 mt-0.5">Created {apiKey.created} &middot; Last used {apiKey.lastUsed}</p>
                          </div>
                          <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <code className="flex-1 rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-600 font-mono">
                            {showKey === i ? apiKey.key.replace("...", "klmnopqrstuvwxyz") : apiKey.key}
                          </code>
                          <button
                            onClick={() => setShowKey(showKey === i ? null : i)}
                            className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
                          >
                            {showKey === i ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                          <button className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Section */}
            {activeTab === "Notifications" && (
              <div className="max-w-3xl space-y-6">
                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Notification Preferences</h3>
                  <p className="text-sm text-gray-500 mb-5">Choose how you want to be notified</p>

                  <div className="mb-4 grid grid-cols-[1fr_60px_60px_60px] gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    <span></span>
                    <span className="text-center">Email</span>
                    <span className="text-center">Push</span>
                    <span className="text-center">Slack</span>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {NOTIFICATION_PREFS.map((pref, i) => (
                      <div key={i} className="grid grid-cols-[1fr_60px_60px_60px] gap-2 items-center py-4 first:pt-0 last:pb-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{pref.label}</p>
                          <p className="text-sm text-gray-500">{pref.description}</p>
                        </div>
                        {/* Email toggle */}
                        <div className="flex justify-center">
                          <button className={`h-6 w-10 rounded-full transition-colors ${pref.email ? "bg-indigo-600" : "bg-gray-200"}`}>
                            <div className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${pref.email ? "translate-x-5" : "translate-x-1"}`} />
                          </button>
                        </div>
                        {/* Push toggle */}
                        <div className="flex justify-center">
                          <button className={`h-6 w-10 rounded-full transition-colors ${pref.push ? "bg-indigo-600" : "bg-gray-200"}`}>
                            <div className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${pref.push ? "translate-x-5" : "translate-x-1"}`} />
                          </button>
                        </div>
                        {/* Slack toggle */}
                        <div className="flex justify-center">
                          <button className={`h-6 w-10 rounded-full transition-colors ${pref.slack ? "bg-indigo-600" : "bg-gray-200"}`}>
                            <div className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${pref.slack ? "translate-x-5" : "translate-x-1"}`} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
                      Save Preferences
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
