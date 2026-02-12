import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

async function getLeads() {
  try {
    const data = await readFile(LEADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveLeads(leads: unknown[]) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(LEADS_FILE, JSON.stringify(leads, null, 2));
}

// POST — Receive updates from n8n workflows
// Used by n8n to update lead status, set prototype URLs, etc.
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const expectedKey = process.env.N8N_API_KEY;

  // Basic API key auth
  if (expectedKey && authHeader !== `Bearer ${expectedKey}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { action, leadId, data } = body;

  if (!action || !leadId) {
    return NextResponse.json(
      { error: "Missing action or leadId" },
      { status: 400 }
    );
  }

  const leads = await getLeads();
  const index = leads.findIndex((l: { id: string }) => l.id === leadId);

  if (index === -1) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  switch (action) {
    case "update_status":
      leads[index].status = data.status;
      break;

    case "set_prototype_url":
      leads[index].prototypeUrl = data.url;
      leads[index].status = "prototype_sent";
      break;

    case "set_walkthrough_url":
      leads[index].walkthroughUrl = data.url;
      break;

    case "add_note":
      leads[index].notes += `\n[${new Date().toISOString()}] ${data.note}`;
      break;

    default:
      return NextResponse.json(
        { error: `Unknown action: ${action}` },
        { status: 400 }
      );
  }

  await saveLeads(leads);

  return NextResponse.json({ success: true, lead: leads[index] });
}
