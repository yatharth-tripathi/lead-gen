"use client";

import React from "react";
import {
  TrendingUp,
  Users,
  Send,
  PhoneCall,
  FileText,
  Trophy,
  DollarSign,
  ArrowDownRight,
  Target,
  Percent,
  Timer,
  BarChart3,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Conversion funnel data                                                     */
/* -------------------------------------------------------------------------- */

interface FunnelStep {
  label: string;
  count: number;
  color: string;
  icon: React.ElementType;
}

const funnelSteps: FunnelStep[] = [
  { label: "Leads",      count: 47, color: "bg-blue-500",   icon: Users },
  { label: "Prototypes",  count: 31, color: "bg-violet-500", icon: Send },
  { label: "Calls",       count: 22, color: "bg-amber-500",  icon: PhoneCall },
  { label: "Proposals",   count: 14, color: "bg-orange-500", icon: FileText },
  { label: "Closed Won",  count: 9,  color: "bg-green-500",  icon: Trophy },
];

/* -------------------------------------------------------------------------- */
/*  Monthly metrics                                                            */
/* -------------------------------------------------------------------------- */

const monthlyMetrics = [
  {
    label: "Conversion Rate",
    value: "19.1%",
    sub: "Lead to Close",
    icon: Percent,
    color: "bg-emerald-100 text-emerald-600",
    trend: "+2.3%",
    up: true,
  },
  {
    label: "Avg Deal Size",
    value: "$25,000",
    sub: "Per closed deal",
    icon: DollarSign,
    color: "bg-blue-100 text-blue-600",
    trend: "+$3.2k",
    up: true,
  },
  {
    label: "Avg Time to Close",
    value: "18 days",
    sub: "From first contact",
    icon: Timer,
    color: "bg-violet-100 text-violet-600",
    trend: "-2 days",
    up: true,
  },
  {
    label: "Pipeline Value",
    value: "$342k",
    sub: "Active opportunities",
    icon: Target,
    color: "bg-amber-100 text-amber-600",
    trend: "+$48k",
    up: true,
  },
  {
    label: "Monthly Revenue",
    value: "$75k",
    sub: "February 2026",
    icon: TrendingUp,
    color: "bg-green-100 text-green-600",
    trend: "+12%",
    up: true,
  },
  {
    label: "Lost Deals",
    value: "4",
    sub: "This month",
    icon: ArrowDownRight,
    color: "bg-red-100 text-red-600",
    trend: "+1",
    up: false,
  },
];

/* -------------------------------------------------------------------------- */
/*  Industry performance                                                       */
/* -------------------------------------------------------------------------- */

interface IndustryData {
  name: string;
  leads: number;
  won: number;
  revenue: number;
  color: string;
}

const industryData: IndustryData[] = [
  { name: "SaaS",          leads: 12, won: 4, revenue: 98000,  color: "bg-blue-500" },
  { name: "FinTech",       leads: 8,  won: 2, revenue: 62000,  color: "bg-violet-500" },
  { name: "HealthTech",    leads: 7,  won: 2, revenue: 55000,  color: "bg-emerald-500" },
  { name: "E-Commerce",    leads: 6,  won: 1, revenue: 32000,  color: "bg-amber-500" },
  { name: "EdTech",        leads: 5,  won: 1, revenue: 22000,  color: "bg-pink-500" },
  { name: "Logistics",     leads: 4,  won: 0, revenue: 0,      color: "bg-orange-500" },
  { name: "Marketplace",   leads: 3,  won: 1, revenue: 18000,  color: "bg-cyan-500" },
  { name: "CleanTech",     leads: 2,  won: 0, revenue: 0,      color: "bg-green-500" },
];

const maxLeads = Math.max(...industryData.map((d) => d.leads));
const maxRevenue = Math.max(...industryData.map((d) => d.revenue));

/* -------------------------------------------------------------------------- */
/*  Conversion between funnel stages                                           */
/* -------------------------------------------------------------------------- */

function conversionRate(from: number, to: number): string {
  if (from === 0) return "0%";
  return `${((to / from) * 100).toFixed(1)}%`;
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="text-slate-500 mt-1">
          Funnel performance, industry insights, and key metrics at a glance.
        </p>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Conversion Funnel                                                   */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-6">
          Conversion Funnel
        </h2>

        {/* Funnel visualization */}
        <div className="flex flex-col gap-3">
          {funnelSteps.map((step, idx) => {
            const widthPercent =
              (step.count / funnelSteps[0].count) * 100;
            const Icon = step.icon;
            const prev = idx > 0 ? funnelSteps[idx - 1] : null;

            return (
              <div key={step.label}>
                {/* Conversion rate between steps */}
                {prev && (
                  <div className="flex items-center gap-2 mb-2 ml-6">
                    <ArrowDownRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-500">
                      {conversionRate(prev.count, step.count)} conversion
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0 ${step.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Bar */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">
                        {step.label}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {step.count}
                      </span>
                    </div>
                    <div className="h-8 bg-slate-100 rounded-lg overflow-hidden">
                      <div
                        className={`h-full rounded-lg ${step.color} transition-all duration-700 ease-out`}
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Overall conversion summary */}
        <div className="mt-6 pt-5 border-t border-slate-200 flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Overall conversion:</span>
            <span className="text-sm font-bold text-green-600">
              {conversionRate(funnelSteps[0].count, funnelSteps[funnelSteps.length - 1].count)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Biggest drop-off:</span>
            <span className="text-sm font-bold text-red-500">
              Proposals {"->"} Close ({conversionRate(funnelSteps[3].count, funnelSteps[4].count)})
            </span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Monthly Metrics                                                     */}
      {/* ------------------------------------------------------------------ */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Monthly Metrics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {monthlyMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${metric.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      metric.up
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    {metric.trend}
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-slate-700 mt-1">
                  {metric.label}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{metric.sub}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Top Performing Industries                                            */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads by Industry */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <BarChart3 className="w-5 h-5 text-slate-500" />
            <h2 className="text-lg font-semibold text-slate-900">
              Leads by Industry
            </h2>
          </div>
          <div className="space-y-3">
            {industryData.map((ind) => (
              <div key={ind.name} className="flex items-center gap-3">
                <span className="text-sm text-slate-600 w-24 flex-shrink-0 truncate">
                  {ind.name}
                </span>
                <div className="flex-1 h-7 bg-slate-100 rounded-md overflow-hidden">
                  <div
                    className={`h-full rounded-md ${ind.color} transition-all duration-700 flex items-center pl-2`}
                    style={{
                      width: `${(ind.leads / maxLeads) * 100}%`,
                    }}
                  >
                    <span className="text-[11px] font-bold text-white drop-shadow-sm">
                      {ind.leads}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by Industry */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <DollarSign className="w-5 h-5 text-slate-500" />
            <h2 className="text-lg font-semibold text-slate-900">
              Revenue by Industry
            </h2>
          </div>
          <div className="space-y-3">
            {industryData
              .filter((d) => d.revenue > 0)
              .sort((a, b) => b.revenue - a.revenue)
              .map((ind) => (
                <div key={ind.name} className="flex items-center gap-3">
                  <span className="text-sm text-slate-600 w-24 flex-shrink-0 truncate">
                    {ind.name}
                  </span>
                  <div className="flex-1 h-7 bg-slate-100 rounded-md overflow-hidden">
                    <div
                      className={`h-full rounded-md ${ind.color} transition-all duration-700 flex items-center pl-2`}
                      style={{
                        width: `${(ind.revenue / maxRevenue) * 100}%`,
                      }}
                    >
                      <span className="text-[11px] font-bold text-white drop-shadow-sm">
                        ${(ind.revenue / 1000).toFixed(0)}k
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 w-16 text-right flex-shrink-0">
                    {ind.won} won
                  </span>
                </div>
              ))}
            {/* Industries with zero revenue */}
            {industryData
              .filter((d) => d.revenue === 0)
              .map((ind) => (
                <div key={ind.name} className="flex items-center gap-3">
                  <span className="text-sm text-slate-600 w-24 flex-shrink-0 truncate">
                    {ind.name}
                  </span>
                  <div className="flex-1 h-7 bg-slate-100 rounded-md overflow-hidden">
                    <div className="h-full flex items-center pl-2">
                      <span className="text-[11px] text-slate-400">$0</span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 w-16 text-right flex-shrink-0">
                    0 won
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Win Rate Table                                                      */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">
            Industry Win Rates
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-6 py-3 font-semibold text-slate-600">
                  Industry
                </th>
                <th className="text-center px-6 py-3 font-semibold text-slate-600">
                  Total Leads
                </th>
                <th className="text-center px-6 py-3 font-semibold text-slate-600">
                  Won
                </th>
                <th className="text-center px-6 py-3 font-semibold text-slate-600">
                  Win Rate
                </th>
                <th className="text-right px-6 py-3 font-semibold text-slate-600">
                  Revenue
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {industryData
                .sort((a, b) => b.revenue - a.revenue)
                .map((ind) => {
                  const winRate =
                    ind.leads > 0
                      ? ((ind.won / ind.leads) * 100).toFixed(0)
                      : "0";
                  return (
                    <tr
                      key={ind.name}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${ind.color}`}
                          />
                          <span className="font-medium text-slate-800">
                            {ind.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-center text-slate-600">
                        {ind.leads}
                      </td>
                      <td className="px-6 py-3.5 text-center text-slate-600">
                        {ind.won}
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 text-xs font-semibold rounded-full ${
                            Number(winRate) >= 30
                              ? "bg-green-50 text-green-600"
                              : Number(winRate) > 0
                              ? "bg-amber-50 text-amber-600"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          {winRate}%
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right font-medium text-slate-800">
                        {ind.revenue > 0
                          ? `$${ind.revenue.toLocaleString()}`
                          : "-"}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-50 border-t border-slate-200">
                <td className="px-6 py-3 font-bold text-slate-900">Total</td>
                <td className="px-6 py-3 text-center font-bold text-slate-900">
                  {industryData.reduce((s, d) => s + d.leads, 0)}
                </td>
                <td className="px-6 py-3 text-center font-bold text-slate-900">
                  {industryData.reduce((s, d) => s + d.won, 0)}
                </td>
                <td className="px-6 py-3 text-center font-bold text-green-600">
                  {(
                    (industryData.reduce((s, d) => s + d.won, 0) /
                      industryData.reduce((s, d) => s + d.leads, 0)) *
                    100
                  ).toFixed(0)}
                  %
                </td>
                <td className="px-6 py-3 text-right font-bold text-slate-900">
                  $
                  {industryData
                    .reduce((s, d) => s + d.revenue, 0)
                    .toLocaleString()}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
