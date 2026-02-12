"use client";

import { X, Check, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const rows = [
  {
    feature: "Visual Design",
    ai: "Template-based, generic styling",
    production: "Custom brand identity, design system",
  },
  {
    feature: "Backend & Database",
    ai: "Mock data, no real backend",
    production: "Scalable architecture, real database, APIs",
  },
  {
    feature: "User Authentication",
    ai: "Simulated login screen",
    production: "OAuth, SSO, encrypted sessions, 2FA",
  },
  {
    feature: "Security",
    ai: "None — demo only",
    production: "OWASP compliance, pen-tested, encrypted",
  },
  {
    feature: "Performance",
    ai: "Works for demos only",
    production: "Optimized for 10K+ concurrent users",
  },
  {
    feature: "Mobile Experience",
    ai: "Desktop only",
    production: "Fully responsive + native app options",
  },
  {
    feature: "Payment Processing",
    ai: "Fake checkout flow",
    production: "Stripe/PayPal integration, PCI compliant",
  },
  {
    feature: "Testing & QA",
    ai: "None",
    production: "Unit tests, integration tests, E2E, CI/CD",
  },
];

export function Comparison() {
  return (
    <section className="py-28 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/[0.08] border border-amber-500/20 mb-6">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-medium text-amber-300">
              Transparency First
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            AI Concept Preview vs.{" "}
            <span className="gradient-text">Production Development</span>
          </h2>
          <p className="mt-5 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We believe in total honesty. Here&apos;s exactly what an AI prototype
            is — and isn&apos;t.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-card rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-3 bg-[#0a0a1a]">
            <div className="p-5 font-semibold text-sm text-gray-500">
              Feature
            </div>
            <div className="p-5 text-center">
              <div className="text-sm font-semibold text-amber-400">
                AI Concept Preview
              </div>
              <div className="text-xs text-gray-600 mt-0.5">
                Free — 24hr delivery
              </div>
            </div>
            <div className="p-5 text-center">
              <div className="text-sm font-semibold text-emerald-400">
                Production Development
              </div>
              <div className="text-xs text-gray-600 mt-0.5">
                Starting at $15K
              </div>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 ${
                i % 2 === 0 ? "bg-white/[0.01]" : "bg-white/[0.03]"
              } border-t border-white/[0.04]`}
            >
              <div className="p-4 sm:p-5 text-sm font-medium text-gray-300">
                {row.feature}
              </div>
              <div className="p-4 sm:p-5 text-center text-sm text-gray-500 flex items-center justify-center gap-2">
                <X className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="hidden sm:inline">{row.ai}</span>
              </div>
              <div className="p-4 sm:p-5 text-center text-sm text-gray-300 flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="hidden sm:inline">{row.production}</span>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-sm text-gray-600 mt-8 max-w-2xl mx-auto leading-relaxed"
        >
          The AI concept preview is a visualization tool — not production
          software. It&apos;s designed to help you see your idea, validate your
          concept, and make informed decisions about building the real thing.
        </motion.p>
      </div>
    </section>
  );
}
