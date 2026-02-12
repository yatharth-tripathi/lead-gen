"use client";

import React, { useState } from "react";
import {
  Users,
  Send,
  PhoneCall,
  FileText,
  Trophy,
  DollarSign,
  Clock,
  ArrowRight,
  GripVertical,
  MoreHorizontal,
  Building2,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

type Status =
  | "new"
  | "prototype_sent"
  | "call_booked"
  | "proposal_sent"
  | "closed_won"
  | "closed_lost";

interface Lead {
  id: string;
  name: string;
  company: string;
  industry: string;
  budget: string;
  status: Status;
  createdAt: string;
}

/* -------------------------------------------------------------------------- */
/*  Mock data                                                                  */
/* -------------------------------------------------------------------------- */

const mockLeads: Lead[] = [
  { id: "1", name: "Sarah Chen", company: "NovaTech AI", industry: "SaaS", budget: "$15k-25k", status: "new", createdAt: "2026-02-10T09:15:00Z" },
  { id: "2", name: "Marcus Williams", company: "UrbanFlow", industry: "Logistics", budget: "$25k-50k", status: "new", createdAt: "2026-02-09T14:30:00Z" },
  { id: "3", name: "Priya Sharma", company: "HealthBridge", industry: "HealthTech", budget: "$50k+", status: "prototype_sent", createdAt: "2026-02-07T11:00:00Z" },
  { id: "4", name: "James O'Brien", company: "FinEdge", industry: "FinTech", budget: "$25k-50k", status: "prototype_sent", createdAt: "2026-02-06T16:45:00Z" },
  { id: "5", name: "Lena Kowalski", company: "EduSpark", industry: "EdTech", budget: "$15k-25k", status: "call_booked", createdAt: "2026-02-04T10:20:00Z" },
  { id: "6", name: "David Park", company: "GreenGrid", industry: "CleanTech", budget: "$50k+", status: "call_booked", createdAt: "2026-02-03T08:00:00Z" },
  { id: "7", name: "Amara Johnson", company: "StyleVault", industry: "E-Commerce", budget: "$25k-50k", status: "proposal_sent", createdAt: "2026-01-30T13:10:00Z" },
  { id: "8", name: "Ravi Patel", company: "DataPulse", industry: "SaaS", budget: "$50k+", status: "proposal_sent", createdAt: "2026-01-28T09:45:00Z" },
  { id: "9", name: "Emily Zhang", company: "PetCircle", industry: "Marketplace", budget: "$15k-25k", status: "closed_won", createdAt: "2026-01-22T15:30:00Z" },
  { id: "10", name: "Tom Baker", company: "BuildRight", industry: "Construction", budget: "$25k-50k", status: "closed_won", createdAt: "2026-01-20T11:00:00Z" },
  { id: "11", name: "Nina Alvarez", company: "FoodieHub", industry: "FoodTech", budget: "$15k-25k", status: "closed_won", createdAt: "2026-01-18T14:20:00Z" },
  { id: "12", name: "Kevin Liu", company: "QuickShip", industry: "Logistics", budget: "$25k-50k", status: "closed_lost", createdAt: "2026-01-25T10:05:00Z" },
  { id: "13", name: "Sofia Martinez", company: "ArtSpace", industry: "Marketplace", budget: "$5k-15k", status: "closed_lost", createdAt: "2026-01-23T16:00:00Z" },
];

interface Activity {
  id: string;
  type: "lead_created" | "prototype_sent" | "call_booked" | "proposal_sent" | "deal_won" | "deal_lost";
  message: string;
  time: string;
}

const mockActivities: Activity[] = [
  { id: "a1", type: "lead_created", message: "New lead Sarah Chen from NovaTech AI submitted a request", time: "2 hours ago" },
  { id: "a2", type: "prototype_sent", message: "Prototype delivered to Priya Sharma (HealthBridge)", time: "5 hours ago" },
  { id: "a3", type: "call_booked", message: "Discovery call booked with Lena Kowalski — Feb 14 at 2:00 PM", time: "1 day ago" },
  { id: "a4", type: "deal_won", message: "Contract signed! Emily Zhang (PetCircle) — $18,000", time: "2 days ago" },
  { id: "a5", type: "proposal_sent", message: "Proposal sent to Amara Johnson at StyleVault — $32,000", time: "3 days ago" },
  { id: "a6", type: "deal_lost", message: "Kevin Liu (QuickShip) chose another vendor", time: "4 days ago" },
  { id: "a7", type: "lead_created", message: "New lead Marcus Williams from UrbanFlow submitted a request", time: "4 days ago" },
  { id: "a8", type: "prototype_sent", message: "Prototype delivered to James O'Brien (FinEdge)", time: "5 days ago" },
];

/* -------------------------------------------------------------------------- */
/*  KPI data                                                                   */
/* -------------------------------------------------------------------------- */

const kpis = [
  { label: "Total Leads", value: "47", change: "+12%", up: true, icon: Users, color: "blue" },
  { label: "Prototypes Sent", value: "31", change: "+8%", up: true, icon: Send, color: "violet" },
  { label: "Calls Booked", value: "22", change: "+15%", up: true, icon: PhoneCall, color: "emerald" },
  { label: "Proposals Sent", value: "14", change: "+5%", up: true, icon: FileText, color: "amber" },
  { label: "Contracts Won", value: "9", change: "+20%", up: true, icon: Trophy, color: "green" },
  { label: "Revenue", value: "$187k", change: "-3%", up: false, icon: DollarSign, color: "rose" },
];

const colorMap: Record<string, { bg: string; iconBg: string; text: string }> = {
  blue:    { bg: "bg-blue-50",    iconBg: "bg-blue-100 text-blue-600",    text: "text-blue-600" },
  violet:  { bg: "bg-violet-50",  iconBg: "bg-violet-100 text-violet-600",  text: "text-violet-600" },
  emerald: { bg: "bg-emerald-50", iconBg: "bg-emerald-100 text-emerald-600", text: "text-emerald-600" },
  amber:   { bg: "bg-amber-50",   iconBg: "bg-amber-100 text-amber-600",   text: "text-amber-600" },
  green:   { bg: "bg-green-50",   iconBg: "bg-green-100 text-green-600",   text: "text-green-600" },
  rose:    { bg: "bg-rose-50",    iconBg: "bg-rose-100 text-rose-600",    text: "text-rose-600" },
};

/* -------------------------------------------------------------------------- */
/*  Pipeline columns                                                           */
/* -------------------------------------------------------------------------- */

interface PipelineColumn {
  key: Status;
  label: string;
  dotColor: string;
  headerBg: string;
}

const pipelineColumns: PipelineColumn[] = [
  { key: "new",            label: "New",            dotColor: "bg-blue-500",   headerBg: "bg-blue-50 text-blue-700" },
  { key: "prototype_sent", label: "Prototype Sent", dotColor: "bg-violet-500", headerBg: "bg-violet-50 text-violet-700" },
  { key: "call_booked",    label: "Call Booked",    dotColor: "bg-amber-500",  headerBg: "bg-amber-50 text-amber-700" },
  { key: "proposal_sent",  label: "Proposal Sent",  dotColor: "bg-orange-500", headerBg: "bg-orange-50 text-orange-700" },
  { key: "closed_won",     label: "Won",            dotColor: "bg-green-500",  headerBg: "bg-green-50 text-green-700" },
  { key: "closed_lost",    label: "Lost",           dotColor: "bg-red-500",    headerBg: "bg-red-50 text-red-700" },
];

/* -------------------------------------------------------------------------- */
/*  Activity helpers                                                           */
/* -------------------------------------------------------------------------- */

const activityDotColors: Record<Activity["type"], string> = {
  lead_created:   "bg-blue-500",
  prototype_sent: "bg-violet-500",
  call_booked:    "bg-amber-500",
  proposal_sent:  "bg-orange-500",
  deal_won:       "bg-green-500",
  deal_lost:      "bg-red-500",
};

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function DashboardPage() {
  const [leads] = useState<Lead[]>(mockLeads);

  const leadsForColumn = (status: Status) =>
    leads.filter((l) => l.status === status);

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Pipeline Overview</h1>
        <p className="text-slate-500 mt-1">
          Track every lead from first contact through to signed contract.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          const c = colorMap[kpi.color];
          return (
            <div
              key={kpi.label}
              className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${c.iconBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-xs font-semibold flex items-center gap-0.5 ${
                    kpi.up ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {kpi.up ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {kpi.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Pipeline Board */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Pipeline Board</h2>
          <span className="text-sm text-slate-500">
            {leads.length} leads total
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {pipelineColumns.map((col) => {
            const items = leadsForColumn(col.key);
            return (
              <div key={col.key} className="flex flex-col">
                {/* Column header */}
                <div
                  className={`flex items-center justify-between px-3 py-2 rounded-t-lg text-sm font-semibold ${col.headerBg}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                    {col.label}
                  </div>
                  <span className="text-xs font-bold opacity-70">
                    {items.length}
                  </span>
                </div>

                {/* Cards */}
                <div className="flex-1 bg-white border border-t-0 border-slate-200 rounded-b-lg p-2 space-y-2 min-h-[180px]">
                  {items.length === 0 && (
                    <p className="text-xs text-slate-400 text-center py-6">
                      No leads
                    </p>
                  )}
                  {items.map((lead) => (
                    <div
                      key={lead.id}
                      className="group bg-slate-50 hover:bg-white border border-slate-200 rounded-lg p-3 cursor-pointer transition-all hover:shadow-sm"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">
                            {lead.name}
                          </p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                            <Building2 className="w-3 h-3 flex-shrink-0" />
                            {lead.company}
                          </p>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-slate-600">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 font-medium">
                          {lead.industry}
                        </span>
                        <span className="text-[10px] text-slate-400 ml-auto">
                          {lead.budget}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Activity
          </h2>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
          {mockActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 px-5 py-4 hover:bg-slate-50 transition-colors"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${
                  activityDotColors[activity.type]
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700">{activity.message}</p>
              </div>
              <span className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
