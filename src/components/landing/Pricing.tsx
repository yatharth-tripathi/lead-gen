"use client";

import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Launchpad",
    price: "$15K\u2013$40K",
    timeline: "4\u20136 weeks",
    description: "Get your core MVP to market fast.",
    features: [
      "3\u20135 core features",
      "1 developer + 1 designer",
      "Responsive web app",
      "Basic analytics integration",
      "30-day post-launch warranty",
      "Weekly progress demos",
    ],
    cta: "Start Building",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$40K\u2013$120K",
    timeline: "8\u201316 weeks",
    description: "Full product build with room to scale.",
    features: [
      "10\u201315 features",
      "2\u20133 devs + designer + PM",
      "Mobile-responsive + API",
      "Payment integration",
      "User auth & roles",
      "3-month post-launch support",
      "CI/CD pipeline",
      "Performance optimization",
    ],
    cta: "Most Popular",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$120K\u2013$300K+",
    timeline: "16\u201332 weeks",
    description: "Enterprise-grade product ecosystem.",
    features: [
      "Full feature ecosystem",
      "4\u20136 devs + designer + PM + QA",
      "Native mobile apps",
      "Advanced security & compliance",
      "Third-party integrations",
      "12-month retainer",
      "Load testing & optimization",
      "Dedicated DevOps",
    ],
    cta: "Let\u2019s Talk",
    highlighted: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export function Pricing() {
  return (
    <section id="pricing" className="py-28 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            When You&apos;re Ready to{" "}
            <span className="gradient-text">Build for Real</span>
          </h2>
          <p className="mt-5 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Three tiers designed to match where you are right now. Every
            engagement starts with a free AI concept preview.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-6 items-stretch"
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              variants={itemVariants}
              className={`rounded-2xl p-8 flex flex-col relative ${
                tier.highlighted
                  ? "gradient-bg text-white ring-1 ring-blue-500/30 scale-105 glow-blue z-10"
                  : "glass-card card-hover text-white"
              }`}
            >
              {/* Tier badge for highlighted */}
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white border border-white/20">
                    Most Popular
                  </div>
                </div>
              )}

              <div>
                <div
                  className={`text-sm font-medium mb-3 ${
                    tier.highlighted ? "text-blue-100" : "text-blue-400"
                  }`}
                >
                  {tier.name}
                </div>
                <div className="text-4xl font-bold mb-1">{tier.price}</div>
                <div
                  className={`text-sm mb-5 ${
                    tier.highlighted ? "text-blue-100" : "text-gray-500"
                  }`}
                >
                  {tier.timeline}
                </div>
                <p
                  className={`text-sm mb-8 leading-relaxed ${
                    tier.highlighted ? "text-blue-100" : "text-gray-400"
                  }`}
                >
                  {tier.description}
                </p>
              </div>

              <ul className="space-y-3.5 mb-10 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        tier.highlighted ? "text-blue-200" : "text-green-400"
                      }`}
                    />
                    <span
                      className={
                        tier.highlighted ? "text-white/90" : "text-gray-300"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#get-prototype"
                className={`block text-center py-3.5 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  tier.highlighted
                    ? "bg-white text-blue-600 hover:bg-blue-50 shadow-lg shadow-black/20"
                    : "gradient-bg text-white hover:opacity-90"
                }`}
              >
                {tier.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-sm text-gray-600 mt-10 leading-relaxed"
        >
          All tiers include a free AI concept preview before any commitment.
          Milestone-based billing — you pay as we deliver.
        </motion.p>
      </div>
    </section>
  );
}
