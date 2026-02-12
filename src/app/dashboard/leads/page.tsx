"use client";

import React, { useEffect, useState } from "react";
import {
  Users,
  Search,
  Filter,
  RefreshCw,
  Eye,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  Inbox,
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
  company: string;
  role: string;
  idea: string;
  industry: string;
  timeline: string;
  budget: string;
  status: Status;
  createdAt: string;
  prototypeUrl: string | null;
  walkthroughUrl: string | null;
  notes: string;
}

/* -------------------------------------------------------------------------- */
/*  Status config                                                              */
/* -------------------------------------------------------------------------- */

const statusConfig: Record<
  Status,
  { label: string; bg: string; text: string; dot: string }
> = {
  new:            { label: "New",            bg: "bg-blue-50",    text: "text-blue-700",    dot: "bg-blue-500" },
  prototype_sent: { label: "Prototype Sent", bg: "bg-violet-50",  text: "text-violet-700",  dot: "bg-violet-500" },
  call_booked:    { label: "Call Booked",    bg: "bg-amber-50",   text: "text-amber-700",   dot: "bg-amber-500" },
  proposal_sent:  { label: "Proposal Sent",  bg: "bg-orange-50",  text: "text-orange-700",  dot: "bg-orange-500" },
  closed_won:     { label: "Won",            bg: "bg-green-50",   text: "text-green-700",   dot: "bg-green-500" },
  closed_lost:    { label: "Lost",           bg: "bg-red-50",     text: "text-red-700",     dot: "bg-red-500" },
};

const allStatuses: Status[] = [
  "new",
  "prototype_sent",
  "call_booked",
  "proposal_sent",
  "closed_won",
  "closed_lost",
];

/* -------------------------------------------------------------------------- */
/*  Fallback mock data (used when API returns nothing)                         */
/* -------------------------------------------------------------------------- */

const fallbackLeads: Lead[] = [
  { id: "1",  name: "Sarah Chen",       email: "sarah@novatech.ai",    company: "NovaTech AI",   role: "CEO",         idea: "AI analytics dashboard",     industry: "SaaS",          timeline: "1-2 months",  budget: "$15k-25k",  status: "new",            createdAt: "2026-02-10T09:15:00Z", prototypeUrl: null, walkthroughUrl: null, notes: "" },
  { id: "2",  name: "Marcus Williams",  email: "marcus@urbanflow.io",  company: "UrbanFlow",     role: "Founder",     idea: "Last-mile delivery platform", industry: "Logistics",     timeline: "2-3 months",  budget: "$25k-50k",  status: "new",            createdAt: "2026-02-09T14:30:00Z", prototypeUrl: null, walkthroughUrl: null, notes: "" },
  { id: "3",  name: "Priya Sharma",     email: "priya@healthbridge.co", company: "HealthBridge",  role: "CTO",         idea: "Telemedicine portal",        industry: "HealthTech",    timeline: "3-6 months",  budget: "$50k+",     status: "prototype_sent", createdAt: "2026-02-07T11:00:00Z", prototypeUrl: "https://proto.example.com/3", walkthroughUrl: null, notes: "" },
  { id: "4",  name: "James O'Brien",    email: "james@finedge.com",    company: "FinEdge",       role: "VP Product",  idea: "Expense management tool",    industry: "FinTech",       timeline: "1-2 months",  budget: "$25k-50k",  status: "prototype_sent", createdAt: "2026-02-06T16:45:00Z", prototypeUrl: "https://proto.example.com/4", walkthroughUrl: null, notes: "" },
  { id: "5",  name: "Lena Kowalski",    email: "lena@eduspark.io",     company: "EduSpark",      role: "Founder",     idea: "Interactive learning app",   industry: "EdTech",        timeline: "2-3 months",  budget: "$15k-25k",  status: "call_booked",    createdAt: "2026-02-04T10:20:00Z", prototypeUrl: "https://proto.example.com/5", walkthroughUrl: null, notes: "Call Feb 14" },
  { id: "6",  name: "David Park",       email: "david@greengrid.co",   company: "GreenGrid",     role: "CEO",         idea: "Carbon tracking dashboard",  industry: "CleanTech",     timeline: "3-6 months",  budget: "$50k+",     status: "call_booked",    createdAt: "2026-02-03T08:00:00Z", prototypeUrl: "https://proto.example.com/6", walkthroughUrl: null, notes: "" },
  { id: "7",  name: "Amara Johnson",    email: "amara@stylevault.com", company: "StyleVault",    role: "Co-Founder",  idea: "Fashion marketplace",        industry: "E-Commerce",    timeline: "2-3 months",  budget: "$25k-50k",  status: "proposal_sent",  createdAt: "2026-01-30T13:10:00Z", prototypeUrl: "https://proto.example.com/7", walkthroughUrl: "https://loom.com/7", notes: "$32k proposal" },
  { id: "8",  name: "Ravi Patel",       email: "ravi@datapulse.io",    company: "DataPulse",     role: "CTO",         idea: "Data pipeline builder",      industry: "SaaS",          timeline: "3-6 months",  budget: "$50k+",     status: "proposal_sent",  createdAt: "2026-01-28T09:45:00Z", prototypeUrl: "https://proto.example.com/8", walkthroughUrl: "https://loom.com/8", notes: "$55k proposal" },
  { id: "9",  name: "Emily Zhang",      email: "emily@petcircle.com",  company: "PetCircle",     role: "Founder",     idea: "Pet services marketplace",   industry: "Marketplace",   timeline: "1-2 months",  budget: "$15k-25k",  status: "closed_won",     createdAt: "2026-01-22T15:30:00Z", prototypeUrl: "https://proto.example.com/9", walkthroughUrl: "https://loom.com/9", notes: "Signed $18k" },
  { id: "10", name: "Tom Baker",        email: "tom@buildright.co",    company: "BuildRight",    role: "Director",    idea: "Project management tool",    industry: "Construction",  timeline: "2-3 months",  budget: "$25k-50k",  status: "closed_won",     createdAt: "2026-01-20T11:00:00Z", prototypeUrl: "https://proto.example.com/10", walkthroughUrl: "https://loom.com/10", notes: "Signed $35k" },
  { id: "11", name: "Nina Alvarez",     email: "nina@foodiehub.io",    company: "FoodieHub",     role: "CEO",         idea: "Restaurant ordering system", industry: "FoodTech",      timeline: "1-2 months",  budget: "$15k-25k",  status: "closed_won",     createdAt: "2026-01-18T14:20:00Z", prototypeUrl: "https://proto.example.com/11", walkthroughUrl: "https://loom.com/11", notes: "Signed $22k" },
  { id: "12", name: "Kevin Liu",        email: "kevin@quickship.com",  company: "QuickShip",     role: "VP Eng",      idea: "Fleet management system",    industry: "Logistics",     timeline: "3-6 months",  budget: "$25k-50k",  status: "closed_lost",    createdAt: "2026-01-25T10:05:00Z", prototypeUrl: "https://proto.example.com/12", walkthroughUrl: null, notes: "Went with competitor" },
  { id: "13", name: "Sofia Martinez",   email: "sofia@artspace.co",    company: "ArtSpace",      role: "Founder",     idea: "Art gallery marketplace",    industry: "Marketplace",   timeline: "1-2 months",  budget: "$5k-15k",   status: "closed_lost",    createdAt: "2026-01-23T16:00:00Z", prototypeUrl: null, walkthroughUrl: null, notes: "Budget too low" },
];

/* -------------------------------------------------------------------------- */
/*  Helper                                                                     */
/* -------------------------------------------------------------------------- */

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

const ROWS_PER_PAGE = 10;

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [page, setPage] = useState(1);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  /* Fetch leads from /api/leads */
  const fetchLeads = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/leads");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: Lead[] = await res.json();
      setLeads(data.length > 0 ? data : fallbackLeads);
    } catch {
      // On error, use fallback data so the dashboard is still useful
      setLeads(fallbackLeads);
      setError("Could not reach API — showing demo data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  /* Filtering & pagination */
  const filtered = leads.filter((lead) => {
    const matchesSearch =
      search === "" ||
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.company.toLowerCase().includes(search.toLowerCase()) ||
      lead.industry.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * ROWS_PER_PAGE,
    safePage * ROWS_PER_PAGE
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
          <p className="text-slate-500 mt-1">
            Manage and track all incoming leads.
          </p>
        </div>
        <button
          onClick={fetchLeads}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Error banner */}
      {error && (
        <div className="flex items-center gap-2 bg-amber-50 text-amber-800 text-sm px-4 py-3 rounded-lg border border-amber-200">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, company, industry, or email..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
          />
        </div>
        {/* Status filter */}
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as Status | "all");
              setPage(1);
            }}
            className="appearance-none pl-10 pr-10 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all cursor-pointer"
          >
            <option value="all">All Statuses</option>
            {allStatuses.map((s) => (
              <option key={s} value={s}>
                {statusConfig[s].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20 text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin mr-2" />
            Loading leads...
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Inbox className="w-10 h-10 mb-2" />
            <p className="font-medium">No leads found</p>
            <p className="text-sm mt-1">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">
                      Name
                    </th>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">
                      Company
                    </th>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">
                      Industry
                    </th>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">
                      Status
                    </th>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">
                      Budget
                    </th>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">
                      Created
                    </th>
                    <th className="text-right px-5 py-3 font-semibold text-slate-600">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginated.map((lead) => {
                    const sc = statusConfig[lead.status];
                    return (
                      <tr
                        key={lead.id}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        {/* Name */}
                        <td className="px-5 py-3.5">
                          <div>
                            <p className="font-medium text-slate-900">
                              {lead.name}
                            </p>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {lead.email}
                            </p>
                          </div>
                        </td>
                        {/* Company */}
                        <td className="px-5 py-3.5">
                          <span className="flex items-center gap-1.5 text-slate-700">
                            <Building2 className="w-3.5 h-3.5 text-slate-400" />
                            {lead.company}
                          </span>
                        </td>
                        {/* Industry */}
                        <td className="px-5 py-3.5">
                          <span className="inline-block px-2 py-0.5 text-xs font-medium rounded bg-slate-100 text-slate-600">
                            {lead.industry}
                          </span>
                        </td>
                        {/* Status */}
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full ${sc.bg} ${sc.text}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${sc.dot}`}
                            />
                            {sc.label}
                          </span>
                        </td>
                        {/* Budget */}
                        <td className="px-5 py-3.5 text-slate-700">
                          {lead.budget}
                        </td>
                        {/* Created */}
                        <td className="px-5 py-3.5">
                          <span className="flex items-center gap-1.5 text-slate-500">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(lead.createdAt)}
                          </span>
                        </td>
                        {/* Actions */}
                        <td className="px-5 py-3.5 text-right">
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-slate-200 bg-slate-50">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-medium text-slate-700">
                  {(safePage - 1) * ROWS_PER_PAGE + 1}
                </span>
                {" - "}
                <span className="font-medium text-slate-700">
                  {Math.min(safePage * ROWS_PER_PAGE, filtered.length)}
                </span>{" "}
                of{" "}
                <span className="font-medium text-slate-700">
                  {filtered.length}
                </span>{" "}
                leads
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => (
                    <button
                      key={num}
                      onClick={() => setPage(num)}
                      className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                        num === safePage
                          ? "bg-blue-600 text-white"
                          : "text-slate-600 hover:bg-white"
                      }`}
                    >
                      {num}
                    </button>
                  )
                )}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage === totalPages}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Detail Modal */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedLead.name}
                </h3>
                <p className="text-sm text-slate-500">{selectedLead.email}</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full ${
                  statusConfig[selectedLead.status].bg
                } ${statusConfig[selectedLead.status].text}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    statusConfig[selectedLead.status].dot
                  }`}
                />
                {statusConfig[selectedLead.status].label}
              </span>
            </div>

            {/* Modal body */}
            <div className="px-6 py-5 space-y-4">
              <DetailRow label="Company" value={selectedLead.company} />
              <DetailRow label="Role" value={selectedLead.role} />
              <DetailRow label="Industry" value={selectedLead.industry} />
              <DetailRow label="Budget" value={selectedLead.budget} />
              <DetailRow label="Timeline" value={selectedLead.timeline} />
              <DetailRow
                label="Created"
                value={formatDate(selectedLead.createdAt)}
              />
              {selectedLead.idea && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    App Idea
                  </p>
                  <p className="text-sm text-slate-700 bg-slate-50 rounded-lg p-3">
                    {selectedLead.idea}
                  </p>
                </div>
              )}
              {selectedLead.prototypeUrl && (
                <DetailRow
                  label="Prototype"
                  value={
                    <a
                      href={selectedLead.prototypeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {selectedLead.prototypeUrl}
                    </a>
                  }
                />
              )}
              {selectedLead.notes && (
                <DetailRow label="Notes" value={selectedLead.notes} />
              )}
            </div>

            {/* Modal footer */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sub-components                                                             */
/* -------------------------------------------------------------------------- */

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider min-w-[90px] pt-0.5">
        {label}
      </p>
      <p className="text-sm text-slate-700 text-right">{value}</p>
    </div>
  );
}
