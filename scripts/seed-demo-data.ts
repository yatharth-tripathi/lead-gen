/**
 * Seed script — generates demo lead data for the dashboard
 * Run: npx tsx scripts/seed-demo-data.ts
 */

import { writeFileSync, mkdirSync } from "fs";
import path from "path";

const DATA_DIR = path.join(__dirname, "..", "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

const names = [
  "Sarah Chen", "Marcus Johnson", "Elena Rodriguez", "David Kim",
  "Priya Sharma", "James Mitchell", "Olivia Torres", "Ryan O'Brien",
  "Aisha Patel", "Thomas Wagner", "Lisa Nakamura", "Carlos Mendez",
  "Emma Sullivan", "Alex Petrov", "Maya Washington", "Daniel Foster",
  "Sophie Larsson", "Michael Okafor", "Rebecca Huang", "Nathan Brooks",
];

const companies = [
  "TaskFlow", "PayBridge", "HealthSync", "EduVerse", "ShopWave",
  "DataPulse", "GreenGrid", "TravelMate", "FoodLoop", "FitTrack",
  "CodeNest", "MediaBloom", "PetConnect", "PropVault", "LegalBuddy",
  "EventSpark", "ArtMarket", "FinWise", "CareLink", "BuildHub",
];

const industries = ["saas", "ecommerce", "marketplace", "fintech", "healthtech", "edtech", "other"];
const budgets = ["15-40k", "40-120k", "120-300k", "unsure"];
const timelines = ["asap", "1-3months", "3-6months", "exploring"];
const roles = ["ceo", "cto", "product", "business", "other"];
const statuses = [
  "new", "new", "new",
  "prototype_sent", "prototype_sent", "prototype_sent", "prototype_sent",
  "call_booked", "call_booked", "call_booked",
  "proposal_sent", "proposal_sent",
  "closed_won", "closed_won",
  "closed_lost",
] as const;

const ideas = [
  "A project management tool specifically for remote creative agencies. Key features: task boards, time tracking, client portals, and automated invoicing.",
  "An AI-powered fitness coaching app that creates personalized workout plans based on user goals, equipment availability, and progress tracking.",
  "A marketplace for local organic farmers to sell directly to consumers. Needs delivery scheduling, subscription boxes, and farmer profiles.",
  "A SaaS platform for property managers to handle tenant communication, maintenance requests, and rent collection in one dashboard.",
  "An EdTech platform that uses AI to create adaptive learning paths for K-12 students based on their performance data.",
  "A healthcare scheduling platform that helps patients find and book specialists, with insurance verification built in.",
  "A fintech app for freelancers that combines invoicing, expense tracking, tax estimation, and banking in one tool.",
  "A social marketplace for handmade and vintage goods — think Etsy but with better discovery and lower fees.",
  "A B2B SaaS tool for restaurant chains to manage inventory across multiple locations with AI demand forecasting.",
  "A pet services marketplace connecting pet owners with walkers, sitters, groomers, and vets in their area.",
];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(daysBack: number): string {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysBack));
  d.setHours(Math.floor(Math.random() * 14) + 8);
  d.setMinutes(Math.floor(Math.random() * 60));
  return d.toISOString();
}

const leads = names.map((name, i) => {
  const status = statuses[i % statuses.length];
  const hasPrototype = ["prototype_sent", "call_booked", "proposal_sent", "closed_won", "closed_lost"].includes(status);
  const company = companies[i];

  return {
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${i}`,
    name,
    email: `${name.toLowerCase().replace(/[^a-z]/g, ".")}@${company.toLowerCase()}.com`,
    company,
    role: randomItem(roles),
    idea: randomItem(ideas),
    industry: randomItem(industries),
    timeline: randomItem(timelines),
    budget: randomItem(budgets),
    status,
    createdAt: randomDate(60),
    prototypeUrl: hasPrototype ? `https://${company.toLowerCase()}.protolaunch-demos.com` : null,
    walkthroughUrl: hasPrototype ? `https://loom.com/share/demo-${company.toLowerCase()}` : null,
    notes: status === "closed_won" ? "Contract signed. Starting development next week." :
           status === "proposal_sent" ? "Proposal sent. Follow up scheduled." :
           status === "call_booked" ? "Discovery call scheduled." : "",
  };
});

mkdirSync(DATA_DIR, { recursive: true });
writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));

console.log(`Seeded ${leads.length} demo leads to ${LEADS_FILE}`);
console.log(`\nBreakdown by status:`);
const statusCounts: Record<string, number> = {};
leads.forEach(l => { statusCounts[l.status] = (statusCounts[l.status] || 0) + 1; });
Object.entries(statusCounts).forEach(([s, c]) => console.log(`  ${s}: ${c}`));
