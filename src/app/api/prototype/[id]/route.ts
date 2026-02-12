import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

interface Lead {
  id: string;
  name: string;
  company: string;
  idea: string;
  industry: string;
  prototypeUrl: string | null;
  createdAt: string;
  status: string;
}

async function getLeads(): Promise<Lead[]> {
  try {
    const data = await readFile(LEADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// GET — Fetch prototype data for delivery page
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const leads = await getLeads();
  const lead = leads.find((l) => l.id === id);

  if (!lead) {
    return NextResponse.json({ error: "Prototype not found" }, { status: 404 });
  }

  // Check if prototype has expired (7 days)
  const createdDate = new Date(lead.createdAt);
  const expiryDate = new Date(createdDate.getTime() + 7 * 24 * 60 * 60 * 1000);
  const isExpired = new Date() > expiryDate;

  return NextResponse.json({
    id: lead.id,
    name: lead.name,
    company: lead.company,
    industry: lead.industry,
    prototypeUrl: lead.prototypeUrl,
    isExpired,
    expiresAt: expiryDate.toISOString(),
    createdAt: lead.createdAt,
  });
}
