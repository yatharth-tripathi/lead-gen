"use client";

import { Check, X, Sparkles, AlertCircle } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ComparisonRow {
  feature: string;
  aiPrototype: string;
  production: string;
}

const comparisonData: ComparisonRow[] = [
  {
    feature: "Visual Design",
    aiPrototype: "Template-based, generic styling",
    production: "Custom brand identity & design system",
  },
  {
    feature: "Backend & Database",
    aiPrototype: "Mock data, no real backend",
    production: "Scalable architecture, real database, APIs",
  },
  {
    feature: "User Authentication",
    aiPrototype: "Simulated login screen",
    production: "OAuth, SSO, encrypted sessions, 2FA",
  },
  {
    feature: "Security & Compliance",
    aiPrototype: "None — demo only",
    production: "OWASP compliance, pen-tested, encrypted",
  },
  {
    feature: "Performance",
    aiPrototype: "Works for demos only",
    production: "Optimized for 10K+ concurrent users",
  },
  {
    feature: "Mobile Experience",
    aiPrototype: "Desktop preview only",
    production: "Fully responsive + native app options",
  },
  {
    feature: "Payment Processing",
    aiPrototype: "Fake checkout flow",
    production: "Stripe/PayPal integration, PCI compliant",
  },
  {
    feature: "Testing & QA",
    aiPrototype: "None",
    production: "Unit tests, integration tests, E2E, CI/CD",
  },
  {
    feature: "Support & Maintenance",
    aiPrototype: "7-day preview link",
    production: "Ongoing support, monitoring, updates",
  },
];

function ComparisonRowComponent({
  row,
  index,
}: {
  row: ComparisonRow;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 p-4 md:p-5 rounded-xl transition-colors duration-300 hover:bg-white/[0.02] ${
        index % 2 === 0 ? "bg-white/[0.01]" : ""
      }`}
    >
      {/* Feature Name */}
      <div className="flex items-center">
        <h3 className="text-sm font-semibold text-white">{row.feature}</h3>
      </div>

      {/* AI Prototype */}
      <div className="flex items-start gap-3 md:border-l md:border-white/[0.04] md:pl-6">
        <div className="flex-shrink-0 mt-0.5">
          <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
            <X className="w-3 h-3 text-red-400" />
          </div>
        </div>
        <p className="text-sm text-zinc-500 leading-relaxed">
          {row.aiPrototype}
        </p>
      </div>

      {/* Production */}
      <div className="flex items-start gap-3 md:border-l md:border-emerald-500/[0.08] md:pl-6">
        <div className="flex-shrink-0 mt-0.5">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
            <Check className="w-3 h-3 text-white" />
          </div>
        </div>
        <p className="text-sm text-zinc-200 leading-relaxed font-medium">
          {row.production}
        </p>
      </div>
    </motion.div>
  );
}

export function Comparison() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <AlertCircle className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold text-amber-300">
              Transparency First
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            AI Prototype vs.{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Production Build
            </span>
          </h2>

          <p className="text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            We believe in radical honesty. Here&apos;s exactly what an AI
            concept preview is — and what it isn&apos;t.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-2xl border border-white/[0.06] bg-zinc-950/50 overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 p-5 md:p-6 border-b border-white/[0.06] bg-white/[0.02]">
              <div>
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                  Feature
                </h3>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex items-center gap-2 mb-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-amber-400">
                    AI Prototype
                  </h3>
                </div>
                <span className="text-xs text-amber-300/70 font-medium">
                  FREE &middot; 24hr delivery
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <h3 className="text-sm font-bold text-emerald-400">
                    Production Build
                  </h3>
                </div>
                <span className="text-xs text-emerald-300/70 font-medium">
                  Starting at $15K
                </span>
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-white/[0.03]">
              {comparisonData.map((row, index) => (
                <ComparisonRowComponent
                  key={row.feature}
                  row={row}
                  index={index}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 max-w-4xl mx-auto"
        >
          <div className="rounded-2xl border border-blue-500/[0.12] bg-blue-500/[0.03] p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">
                  The prototype is{" "}
                  <span className="text-emerald-400">FREE</span>. Production is
                  where we build the real thing.
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  The AI concept preview is a visualization tool — not production
                  software. It&apos;s designed to help you see your idea,
                  validate your concept with stakeholders, and make informed
                  decisions about building the real thing.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
