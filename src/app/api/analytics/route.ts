import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

interface Lead {
  id: string;
  status: string;
  industry: string;
  budget: string;
  createdAt: string;
}

async function getLeads(): Promise<Lead[]> {
  try {
    const data = await readFile(LEADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function GET() {
  const leads = await getLeads();

  const total = leads.length;
  const byStatus = {
    new: leads.filter((l) => l.status === "new").length,
    prototype_sent: leads.filter((l) => l.status === "prototype_sent").length,
    call_booked: leads.filter((l) => l.status === "call_booked").length,
    proposal_sent: leads.filter((l) => l.status === "proposal_sent").length,
    closed_won: leads.filter((l) => l.status === "closed_won").length,
    closed_lost: leads.filter((l) => l.status === "closed_lost").length,
  };

  // Industry breakdown
  const byIndustry: Record<string, number> = {};
  leads.forEach((l) => {
    const ind = l.industry || "unknown";
    byIndustry[ind] = (byIndustry[ind] || 0) + 1;
  });

  // Budget breakdown
  const byBudget: Record<string, number> = {};
  leads.forEach((l) => {
    const b = l.budget || "unsure";
    byBudget[b] = (byBudget[b] || 0) + 1;
  });

  // Conversion rates
  const prototypeRate = total > 0 ? ((byStatus.prototype_sent + byStatus.call_booked + byStatus.proposal_sent + byStatus.closed_won) / total * 100).toFixed(1) : "0";
  const callRate = total > 0 ? ((byStatus.call_booked + byStatus.proposal_sent + byStatus.closed_won) / total * 100).toFixed(1) : "0";
  const closeRate = total > 0 ? (byStatus.closed_won / total * 100).toFixed(1) : "0";

  // Weekly lead count (last 12 weeks)
  const weeklyLeads: { week: string; count: number }[] = [];
  for (let i = 11; i >= 0; i--) {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - (i * 7 + weekStart.getDay()));
    weekStart.setHours(0, 0, 0, 0);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 7);

    const count = leads.filter((l) => {
      const d = new Date(l.createdAt);
      return d >= weekStart && d < weekEnd;
    }).length;

    weeklyLeads.push({
      week: weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      count,
    });
  }

  return NextResponse.json({
    total,
    byStatus,
    byIndustry,
    byBudget,
    conversionRates: {
      leadToPrototype: prototypeRate,
      leadToCall: callRate,
      leadToClose: closeRate,
    },
    weeklyLeads,
  });
}
