"use client";

import { Check, ArrowRight, Sparkles, Zap, Crown } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface PricingTier {
  name: string;
  icon: React.ReactNode;
  price: string;
  priceDetail: string;
  timeline: string;
  description: string;
  features: string[];
  cta: string;
  ctaLink: string;
  highlighted: boolean;
  gradient: string;
}

const tiers: PricingTier[] = [
  {
    name: "Launchpad",
    icon: <Zap className="w-5 h-5" />,
    price: "$15K–$40K",
    priceDetail: "Starting at $15,000",
    timeline: "4–6 weeks",
    description:
      "Perfect for startups getting their core MVP to market fast.",
    features: [
      "3–5 core features",
      "1 senior developer + 1 designer",
      "Responsive web application",
      "Basic analytics integration",
      "30-day post-launch warranty",
      "Weekly progress demos",
      "Clean, modern UI/UX",
      "Production deployment",
    ],
    cta: "Start Building",
    ctaLink: "#get-prototype",
    highlighted: false,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Growth",
    icon: <Sparkles className="w-5 h-5" />,
    price: "$40K–$120K",
    priceDetail: "Starting at $40,000",
    timeline: "8–16 weeks",
    description:
      "Full-featured product with scalability and advanced integrations.",
    features: [
      "10–15 advanced features",
      "2–3 developers + designer + PM",
      "Mobile-responsive + REST API",
      "Payment integration (Stripe/PayPal)",
      "User authentication & role management",
      "3-month post-launch support",
      "CI/CD pipeline setup",
      "Performance optimization",
      "Admin dashboard",
      "Email notifications",
      "Third-party API integrations",
    ],
    cta: "Most Popular",
    ctaLink: "#get-prototype",
    highlighted: true,
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    name: "Scale",
    icon: <Crown className="w-5 h-5" />,
    price: "$120K–$300K+",
    priceDetail: "Starting at $120,000",
    timeline: "16–32 weeks",
    description:
      "Enterprise-grade platform with dedicated team and white-glove service.",
    features: [
      "Full feature ecosystem",
      "4–6 developers + designer + PM + QA",
      "Native iOS & Android apps",
      "Advanced security & compliance (SOC 2)",
      "Multiple third-party integrations",
      "12-month retainer included",
      "Load testing & infrastructure",
      "Dedicated DevOps engineer",
      "Advanced analytics & BI",
      "Priority support & SLA",
      "Custom workflows & automations",
      "Multi-tenant architecture",
    ],
    cta: "Let's Talk",
    ctaLink: "#get-prototype",
    highlighted: false,
    gradient: "from-amber-500 to-orange-500",
  },
];

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"project" | "retainer">(
    "project"
  );

  return (
    <section id="pricing" className="relative py-20 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-zinc-600 tracking-[0.2em] uppercase font-medium mb-4">
            Pricing
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            When You&apos;re Ready to{" "}
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Build for Real
            </span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Three tiers designed to match your ambition. Every engagement starts
            with a free AI concept preview — no commitment required.
          </p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-900/80 border border-white/[0.06]"
          >
            <button
              onClick={() => setBillingPeriod("project")}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                billingPeriod === "project"
                  ? "bg-white/[0.08] text-white border border-white/[0.08]"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Project-Based
            </button>
            <button
              onClick={() => setBillingPeriod("retainer")}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                billingPeriod === "retainer"
                  ? "bg-white/[0.08] text-white border border-white/[0.08]"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Monthly Retainer
            </button>
          </motion.div>
        </motion.div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className={`relative ${
                tier.highlighted ? "lg:-mt-4 lg:mb-4" : ""
              }`}
            >
              {/* Popular Badge */}
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <div
                    className={`px-4 py-1 bg-gradient-to-r ${tier.gradient} rounded-full`}
                  >
                    <span className="text-[11px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      Most Popular
                    </span>
                  </div>
                </div>
              )}

              {/* Card */}
              <div
                className={`relative h-full rounded-2xl border bg-zinc-950/50 overflow-hidden transition-all duration-500 hover:-translate-y-2 group ${
                  tier.highlighted
                    ? "border-violet-500/30"
                    : "border-white/[0.06] hover:border-white/[0.12]"
                }`}
              >
                <div className="p-8 lg:p-9 flex flex-col h-full">
                  {/* Icon & Name */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${tier.gradient} flex items-center justify-center`}
                    >
                      {tier.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {tier.name}
                      </h3>
                      <p className="text-xs text-zinc-500">{tier.timeline}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-white mb-1 tracking-tight">
                      {tier.price}
                    </div>
                    <p className="text-sm text-zinc-500">
                      {billingPeriod === "project"
                        ? tier.priceDetail
                        : "Custom monthly retainer"}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-400 leading-relaxed mb-8">
                    {tier.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-10 flex-1">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-zinc-300 leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href={tier.ctaLink}
                    className={`block text-center py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      tier.highlighted
                        ? `bg-gradient-to-r ${tier.gradient} text-white hover:opacity-90 shadow-lg`
                        : "bg-white/[0.04] border border-white/[0.08] text-white hover:bg-white/[0.08]"
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {tier.cta}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center space-y-4"
        >
          <p className="text-sm text-zinc-500 max-w-2xl mx-auto">
            All tiers include a{" "}
            <span className="text-emerald-400 font-semibold">
              free AI concept preview
            </span>{" "}
            before any commitment. Milestone-based billing — you only pay as we
            deliver verified results.
          </p>

          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/[0.06] bg-zinc-950/50">
            <Crown className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-zinc-400">
              Need something bigger?{" "}
              <a
                href="#get-prototype"
                className="text-white font-semibold hover:text-blue-400 transition-colors"
              >
                Talk to us about enterprise
              </a>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
