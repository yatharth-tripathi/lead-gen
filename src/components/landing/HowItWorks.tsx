"use client";

import { MessageSquare, Cpu, Eye, Handshake } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: MessageSquare,
    title: "Tell Us Your Idea",
    description:
      "Fill out a quick form describing your app concept, target users, and key features. Takes 5 minutes.",
    detail: "We review every submission personally — no bots, no auto-replies.",
  },
  {
    icon: Cpu,
    title: "We Generate Your Preview",
    description:
      "Our team uses AI tools to rapidly create a clickable, multi-screen concept preview of your product.",
    detail: "3-4 screens, branded UI, realistic data — deployed to a live URL.",
  },
  {
    icon: Eye,
    title: "Review Your Prototype",
    description:
      "You receive a personal video walkthrough plus a live link to explore the prototype yourself.",
    detail:
      "We highlight what works, what needs production engineering, and key technical considerations.",
  },
  {
    icon: Handshake,
    title: "Decide Your Next Step",
    description:
      "Love it? We scope the full production build. Not ready? No pressure — the preview is yours to keep for 7 days.",
    detail:
      "Zero obligation. Most prospects book a discovery call within 48 hours.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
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

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="mt-5 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            From idea to clickable prototype in under 24 hours. Here&apos;s the
            process.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              variants={itemVariants}
              className="relative"
            >
              {/* Connector line between cards on large screens */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-14 left-full w-full h-px z-10 -translate-x-1/2">
                  <div className="w-full h-px bg-gradient-to-r from-blue-500/30 via-purple-500/20 to-transparent" />
                </div>
              )}

              <div className="glass-card card-hover rounded-2xl p-7 h-full flex flex-col">
                {/* Step number */}
                <div className="text-xs font-bold gradient-text tracking-widest mb-4">
                  STEP {i + 1}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center mb-5">
                  <step.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {step.description}
                </p>
                <p className="text-xs text-gray-600 italic mt-auto">
                  {step.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
