import { NextRequest, NextResponse } from "next/server";
import { writeFile, readFile, mkdir } from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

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
  status: "new" | "prototype_sent" | "call_booked" | "proposal_sent" | "closed_won" | "closed_lost";
  createdAt: string;
  prototypeUrl: string | null;
  walkthroughUrl: string | null;
  notes: string;
}

async function getLeads(): Promise<Lead[]> {
  try {
    const data = await readFile(LEADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveLeads(leads: Lead[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(LEADS_FILE, JSON.stringify(leads, null, 2));
}

// POST — Create new lead
export async function POST(req: NextRequest) {
  const body = await req.json();

  const lead: Lead = {
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name: body.name || "",
    email: body.email || "",
    company: body.company || "",
    role: body.role || "",
    idea: body.idea || "",
    industry: body.industry || "",
    timeline: body.timeline || "",
    budget: body.budget || "",
    status: "new",
    createdAt: new Date().toISOString(),
    prototypeUrl: null,
    walkthroughUrl: null,
    notes: "",
  };

  const leads = await getLeads();
  leads.push(lead);
  await saveLeads(leads);

  // TODO: Trigger n8n webhook here
  // await fetch(process.env.N8N_WEBHOOK_URL, { method: "POST", body: JSON.stringify(lead) });

  return NextResponse.json({ success: true, leadId: lead.id });
}

// GET — List all leads (for dashboard)
export async function GET() {
  const leads = await getLeads();
  return NextResponse.json(leads);
}
