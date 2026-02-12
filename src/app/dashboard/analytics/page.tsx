"use client";

import React, { useEffect, useState } from "react";
import {
  TrendingUp,
  Users,
  Send,
  PhoneCall,
  FileText,
  Trophy,
  ArrowDownRight,
  Percent,
  Timer,
  BarChart3,
  DollarSign,
  Loader2,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

interface AnalyticsData {
  summary: {
    total: number;
    period: string;
    avgTimeToConversion: string;
    avgResponseTime: string;
  };
  byStatus: Record<string, number>;
  byIndustry: Record<string, number>;
  byBudget: Record<string, number>;
  conversionRates: Record<string, string>;
  funnel: { stage: string; count: number; percentage: number }[];
  topIndustries: { industry: string; total: number; closed: number; close_rate: number }[];
  recentLeads: { id: string; name: string; email: string; company: string; industry: string; status: string; created_at: string }[];
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function conversionRate(from: number, to: number): string {
  if (from === 0) return "0%";
  return `${((to / from) * 100).toFixed(1)}%`;
}

const funnelIcons: Record<string, React.ElementType> = {
  "New Leads": Users,
  "Prototype Sent": Send,
  "Call Booked": PhoneCall,
  "Proposal Sent": FileText,
  "Closed Won": Trophy,
};

const funnelColors: Record<string, string> = {
  "New Leads": "bg-blue-500",
  "Prototype Sent": "bg-violet-500",
  "Call Booked": "bg-amber-500",
  "Proposal Sent": "bg-orange-500",
  "Closed Won": "bg-green-500",
};

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const res = await fetch("/api/analytics?period=all");
        if (res.ok) {
          const json = await res.json();
          setData(json.data);
        }
      } catch {
        // Silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-16 text-slate-500">
        <BarChart3 className="w-10 h-10 mx-auto mb-3 text-slate-300" />
        <p className="font-medium">No analytics data available</p>
        <p className="text-sm mt-1">Submit leads to start seeing metrics.</p>
      </div>
    );
  }

  const { summary, funnel, byIndustry, conversionRates, topIndustries, recentLeads } = data;

  const maxIndustryCount = Math.max(...Object.values(byIndustry), 1);

  const metricCards = [
    {
      label: "Conversion Rate",
      value: conversionRates.leadToClose || "0%",
      sub: "Lead to Close",
      icon: Percent,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Avg Time to Close",
      value: summary.avgTimeToConversion,
      sub: "From first contact",
      icon: Timer,
      color: "bg-violet-100 text-violet-600",
    },
    {
      label: "Response Time",
      value: summary.avgResponseTime,
      sub: "Lead to prototype",
      icon: TrendingUp,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Total Leads",
      value: String(summary.total),
      sub: summary.period === "all" ? "All time" : `Last ${summary.period}`,
      icon: Users,
      color: "bg-amber-100 text-amber-600",
    },
  ];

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

        <div className="flex flex-col gap-3">
          {funnel.map((step, idx) => {
            const widthPercent = funnel[0].count > 0
              ? (step.count / funnel[0].count) * 100
              : 0;
            const Icon = funnelIcons[step.stage] || Users;
            const color = funnelColors[step.stage] || "bg-slate-500";
            const prev = idx > 0 ? funnel[idx - 1] : null;

            return (
              <div key={step.stage}>
                {prev && (
                  <div className="flex items-center gap-2 mb-2 ml-6">
                    <ArrowDownRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-500">
                      {conversionRate(prev.count, step.count)} conversion
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0 ${color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">
                        {step.stage}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {step.count}
                      </span>
                    </div>
                    <div className="h-8 bg-slate-100 rounded-lg overflow-hidden">
                      <div
                        className={`h-full rounded-lg ${color} transition-all duration-700 ease-out`}
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-5 border-t border-slate-200 flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Overall conversion:</span>
            <span className="text-sm font-bold text-green-600">
              {conversionRates.leadToClose || "0%"}
            </span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Metric Cards                                                        */}
      {/* ------------------------------------------------------------------ */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Key Metrics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metricCards.map((metric) => {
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
      {/*  Leads by Industry                                                   */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <BarChart3 className="w-5 h-5 text-slate-500" />
          <h2 className="text-lg font-semibold text-slate-900">
            Leads by Industry
          </h2>
        </div>
        <div className="space-y-3">
          {Object.entries(byIndustry).length === 0 && (
            <p className="text-sm text-slate-400 py-4 text-center">No industry data yet.</p>
          )}
          {Object.entries(byIndustry)
            .sort(([, a], [, b]) => b - a)
            .map(([industry, count]) => (
              <div key={industry} className="flex items-center gap-3">
                <span className="text-sm text-slate-600 w-24 flex-shrink-0 truncate">
                  {industry}
                </span>
                <div className="flex-1 h-7 bg-slate-100 rounded-md overflow-hidden">
                  <div
                    className="h-full rounded-md bg-blue-500 transition-all duration-700 flex items-center pl-2"
                    style={{ width: `${(count / maxIndustryCount) * 100}%` }}
                  >
                    <span className="text-[11px] font-bold text-white drop-shadow-sm">
                      {count}
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Top Industries Win Rate                                             */}
      {/* ------------------------------------------------------------------ */}
      {topIndustries.length > 0 && (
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
                  <th className="text-left px-6 py-3 font-semibold text-slate-600">Industry</th>
                  <th className="text-center px-6 py-3 font-semibold text-slate-600">Total</th>
                  <th className="text-center px-6 py-3 font-semibold text-slate-600">Won</th>
                  <th className="text-center px-6 py-3 font-semibold text-slate-600">Win Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topIndustries.map((ind) => (
                  <tr key={ind.industry} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3.5 font-medium text-slate-800">{ind.industry}</td>
                    <td className="px-6 py-3.5 text-center text-slate-600">{ind.total}</td>
                    <td className="px-6 py-3.5 text-center text-slate-600">{ind.closed}</td>
                    <td className="px-6 py-3.5 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 text-xs font-semibold rounded-full ${
                          Number(ind.close_rate) >= 30
                            ? "bg-green-50 text-green-600"
                            : Number(ind.close_rate) > 0
                            ? "bg-amber-50 text-amber-600"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {ind.close_rate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
