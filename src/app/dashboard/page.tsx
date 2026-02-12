"use client";

import React, { useState, useEffect } from "react";
import {
  Users,
  Send,
  PhoneCall,
  FileText,
  Trophy,
  MoreHorizontal,
  Building2,
  TrendingUp,
  TrendingDown,
  Clock,
  ArrowRight,
  Loader2,
  Sparkles,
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
  email: string;
  company: string | null;
  industry: string | null;
  budget: string | null;
  status: Status;
  created_at: string;
}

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

const colorMap: Record<string, { iconBg: string }> = {
  blue:    { iconBg: "bg-blue-100 text-blue-600" },
  violet:  { iconBg: "bg-violet-100 text-violet-600" },
  emerald: { iconBg: "bg-emerald-100 text-emerald-600" },
  amber:   { iconBg: "bg-amber-100 text-amber-600" },
  green:   { iconBg: "bg-green-100 text-green-600" },
};

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLeads() {
      try {
        const res = await fetch("/api/leads?limit=100");
        if (res.ok) {
          const json = await res.json();
          setLeads(json.data || []);
        }
      } catch {
        // Silently fail — dashboard shows empty state
      } finally {
        setLoading(false);
      }
    }
    fetchLeads();
  }, []);

  async function handleGenerate(leadId: string) {
    setGenerating(leadId);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId }),
      });
      if (res.ok) {
        // Refresh leads to get updated status
        const refresh = await fetch("/api/leads?limit=100");
        if (refresh.ok) {
          const json = await refresh.json();
          setLeads(json.data || []);
        }
      }
    } catch {
      // Handle error
    } finally {
      setGenerating(null);
    }
  }

  const leadsForColumn = (status: Status) =>
    leads.filter((l) => l.status === status);

  // Compute KPIs from real data
  const total = leads.length;
  const byStatus = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.status] = (acc[l.status] || 0) + 1;
    return acc;
  }, {});

  const kpis = [
    { label: "Total Leads", value: total, icon: Users, color: "blue" },
    { label: "Prototypes Sent", value: byStatus.prototype_sent || 0, icon: Send, color: "violet" },
    { label: "Calls Booked", value: byStatus.call_booked || 0, icon: PhoneCall, color: "emerald" },
    { label: "Proposals Sent", value: byStatus.proposal_sent || 0, icon: FileText, color: "amber" },
    { label: "Deals Won", value: byStatus.closed_won || 0, icon: Trophy, color: "green" },
  ];

  function timeAgo(dateStr: string) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
      </div>
    );
  }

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
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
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
                            {lead.company || "No company"}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {lead.status === "new" && (
                            <button
                              onClick={() => handleGenerate(lead.id)}
                              disabled={generating === lead.id}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-violet-500 hover:text-violet-700"
                              title="Generate Prototype"
                            >
                              {generating === lead.id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Sparkles className="w-4 h-4" />
                              )}
                            </button>
                          )}
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-slate-600">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {lead.industry && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 font-medium">
                            {lead.industry}
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400 ml-auto">
                          {lead.budget || "N/A"}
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

      {/* Recent Leads */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Leads
          </h2>
          <a
            href="/dashboard/leads"
            className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
          {leads.slice(0, 8).map((lead) => (
            <div
              key={lead.id}
              className="flex items-center gap-3 px-5 py-4 hover:bg-slate-50 transition-colors"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  pipelineColumns.find((c) => c.key === lead.status)?.dotColor || "bg-slate-300"
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700">
                  <span className="font-medium">{lead.name}</span>
                  {lead.company && (
                    <span className="text-slate-400"> from {lead.company}</span>
                  )}
                </p>
              </div>
              <span className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {timeAgo(lead.created_at)}
              </span>
            </div>
          ))}
          {leads.length === 0 && (
            <div className="px-5 py-8 text-center text-sm text-slate-400">
              No leads yet. Submit a lead from the landing page to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
