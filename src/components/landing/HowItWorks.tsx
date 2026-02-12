"use client";

import { MessageSquare, Cpu, Eye, Handshake } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    icon: MessageSquare,
    title: "Submit Your Idea",
    description:
      "Fill out a quick form describing your app concept, target users, and key features.",
    detail: "We review every submission personally — no bots, no auto-replies.",
    time: "~2 min",
    gradient: "from-blue-500 to-cyan-500",
    number: "01",
  },
  {
    icon: Cpu,
    title: "AI Generates",
    description:
      "Our team uses AI tools to rapidly create a clickable, multi-screen concept preview of your product.",
    detail:
      "3-4 screens, branded UI, realistic data — deployed to a live URL.",
    time: "~2 hours",
    gradient: "from-violet-500 to-fuchsia-500",
    number: "02",
  },
  {
    icon: Eye,
    title: "Review Prototype",
    description:
      "You receive a personal video walkthrough plus a live link to explore the prototype yourself.",
    detail:
      "We highlight what works, what needs production engineering, and key considerations.",
    time: "~5 minutes",
    gradient: "from-amber-500 to-orange-500",
    number: "03",
  },
  {
    icon: Handshake,
    title: "Decide Next Step",
    description:
      "Love it? We scope the full production build. Not ready? No pressure — the preview is yours to keep.",
    detail:
      "Zero obligation. Most prospects book a discovery call within 48 hours.",
    time: "Your call",
    gradient: "from-emerald-500 to-teal-500",
    number: "04",
  },
];

function TimelineLine({ index }: { index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div
      ref={ref}
      className="hidden lg:flex absolute top-[3.25rem] left-[calc(100%+0.5rem)] w-[calc(100%-1rem)] items-center z-0"
    >
      {/* Dashed line */}
      <div className="w-full h-px border-t border-dashed border-zinc-800" />
      {/* Animated glow traveling across */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{
          duration: 0.8,
          delay: index * 0.3 + 0.4,
          ease: [0.22, 0.61, 0.36, 1],
        }}
        className="absolute inset-0 h-px bg-gradient-to-r from-zinc-700 via-zinc-500 to-zinc-700 origin-left"
      />
    </div>
  );
}

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="relative group"
    >
      {/* Connecting line */}
      {index < steps.length - 1 && <TimelineLine index={index} />}

      <div className="relative h-full">
        {/* Number + Icon row */}
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.15 + 0.2,
              ease: "backOut",
            }}
            className={`relative flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}
          >
            <step.icon className="w-6 h-6 text-white" />
          </motion.div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-zinc-600 tracking-wider">
              {step.number}
            </span>
            <span className="text-xs text-zinc-600 px-2.5 py-1 rounded-full border border-zinc-800 bg-zinc-900/50">
              {step.time}
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="rounded-2xl border border-white/[0.06] bg-zinc-950/50 p-6 transition-all duration-500 hover:border-white/[0.12] group-hover:translate-y-[-4px]">
          {/* Title */}
          <h3 className="text-lg font-bold text-white mb-3 tracking-tight">
            {step.title}
          </h3>

          {/* Description */}
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">
            {step.description}
          </p>

          {/* Detail */}
          <div className="pt-4 border-t border-white/[0.04]">
            <p className="text-xs text-zinc-600 leading-relaxed italic">
              {step.detail}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-20"
        >
          <p className="text-xs text-zinc-600 tracking-[0.2em] uppercase font-medium mb-4">
            Simple 4-Step Process
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            How It{" "}
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Works
            </span>
          </h2>

          <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            From idea to clickable prototype in under 5 minutes.{" "}
            <span className="text-zinc-300">Zero risk, maximum impact.</span>
          </p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <StepCard key={step.title} step={step} index={index} />
          ))}
        </div>

        {/* Bottom hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-sm text-zinc-600">
            Ready to see your idea come to life?
          </p>
        </motion.div>
      </div>
    </section>
  );
}
