"use client";

import { ArrowRight, Clock, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background — single soft radial gradient, no orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.15),transparent)]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="text-center">
          {/* Small pill badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <span className="inline-flex items-center gap-2 text-[13px] font-medium text-gray-400 tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Free for qualified startups
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            className="mt-8 text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            Your app idea,
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              built overnight.
            </span>
          </motion.h1>

          {/* Sub copy */}
          <motion.p
            className="mt-7 text-lg sm:text-xl text-gray-400 max-w-xl mx-auto leading-relaxed"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            We turn your concept into a clickable prototype in under 24 hours.
            Free. No strings. Just your vision, realized.
          </motion.p>

          {/* CTA row */}
          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            <a
              href="#get-prototype"
              className="group inline-flex items-center gap-2.5 bg-white text-gray-950 px-7 py-3.5 rounded-full text-[15px] font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Get your free prototype
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
            <a
              href="#showcase"
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-gray-400 hover:text-white px-7 py-3.5 rounded-full border border-white/10 hover:border-white/20 transition-all duration-200"
            >
              View examples
            </a>
          </motion.div>

          {/* Trust row */}
          <motion.div
            className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
          >
            {[
              { icon: Clock, text: "24-hour delivery" },
              { icon: Shield, text: "100% free" },
              { icon: Zap, text: "150+ shipped" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-[13px] text-gray-500"
              >
                <item.icon className="w-3.5 h-3.5" />
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard preview image area */}
        <motion.div
          className="mt-20 relative mx-auto max-w-4xl"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Glow */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.08] to-transparent" />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-violet-500/10 via-transparent to-transparent blur-2xl -z-10" />

          <div className="relative rounded-2xl border border-white/[0.06] bg-[#0c0c18] overflow-hidden shadow-2xl">
            {/* Minimal top bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.04]">
              <div className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
              <div className="flex-1 mx-16">
                <div className="h-5 rounded bg-white/[0.03] max-w-[200px] mx-auto" />
              </div>
            </div>

            {/* Dashboard mock content */}
            <div className="p-6 sm:p-8 grid grid-cols-12 gap-4 min-h-[340px]">
              {/* Sidebar */}
              <div className="col-span-3 hidden sm:flex flex-col gap-3">
                <div className="h-8 rounded-lg bg-white/[0.04] w-full" />
                <div className="h-6 rounded-lg bg-gradient-to-r from-blue-500/20 to-violet-500/20 border border-blue-500/10 w-full" />
                <div className="h-6 rounded-lg bg-white/[0.03] w-full" />
                <div className="h-6 rounded-lg bg-white/[0.03] w-full" />
                <div className="h-6 rounded-lg bg-white/[0.03] w-3/4" />
                <div className="flex-1" />
                <div className="h-6 rounded-lg bg-white/[0.03] w-full" />
              </div>

              {/* Main area */}
              <div className="col-span-12 sm:col-span-9 flex flex-col gap-4">
                {/* Metric cards row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Active Users", value: "2,847", change: "+12.5%" },
                    { label: "Revenue", value: "$48.2K", change: "+8.1%" },
                    { label: "Conversion", value: "3.24%", change: "+2.4%" },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.04] p-3 sm:p-4"
                    >
                      <div className="text-[10px] sm:text-xs text-gray-600 mb-1">
                        {m.label}
                      </div>
                      <div className="text-sm sm:text-lg font-semibold text-white">
                        {m.value}
                      </div>
                      <div className="text-[10px] sm:text-xs text-emerald-400 mt-0.5">
                        {m.change}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart area placeholder */}
                <div className="flex-1 rounded-xl bg-white/[0.02] border border-white/[0.04] p-4 flex flex-col justify-end">
                  <div className="flex items-end gap-1.5 h-24">
                    {[40, 55, 35, 65, 50, 80, 60, 75, 45, 90, 70, 85].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm bg-gradient-to-t from-blue-500/30 to-violet-500/30"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Bottom row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-3 h-16" />
                  <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-3 h-16" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
