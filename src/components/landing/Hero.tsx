"use client";

import { ArrowRight, Play } from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useState, useCallback } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay, ease },
  }),
};

export function Hero() {
  const words = [
    "SaaS platforms",
    "E-commerce stores",
    "AI applications",
    "Mobile apps",
    "Marketplaces",
  ];
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const moveX = useTransform(smoothX, [-500, 500], [-8, 8]);
  const moveY = useTransform(smoothY, [-500, 500], [-6, 6]);
  const rotateX = useTransform(smoothY, [-500, 500], [2, -2]);
  const rotateY = useTransform(smoothX, [-500, 500], [-2, 2]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    },
    [mouseX, mouseY]
  );

  useEffect(() => {
    const current = words[wordIndex];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === current) {
      const t = setTimeout(() => setIsDeleting(true), 2500);
      return () => clearTimeout(t);
    }
    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
      return;
    }

    const t = setTimeout(() => {
      setDisplayText(
        current.substring(0, displayText.length + (isDeleting ? -1 : 1))
      );
    }, speed);
    return () => clearTimeout(t);
  }, [displayText, isDeleting, wordIndex]);

  useEffect(() => {
    const t1 = 247,
      t2 = 180;
    let step = 0;
    const total = 50;
    const interval = setInterval(() => {
      step++;
      const p = 1 - Math.pow(1 - step / total, 3);
      setCount1(Math.floor(t1 * p));
      setCount2(Math.floor(t2 * p));
      if (step >= total) {
        setCount1(t1);
        setCount2(t2);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div
          className="absolute -top-[30%] left-[10%] w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] rounded-full opacity-[0.07]"
          style={{
            background:
              "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-[20%] right-[5%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full opacity-[0.05]"
          style={{
            background:
              "radial-gradient(circle, #6366f1 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse 50% 50% at 50% 50%, black 0%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 50% 50% at 50% 50%, black 0%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-0">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] text-xs font-medium text-zinc-500 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Free for qualified startups
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="mt-8 text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[1] tracking-[-0.03em] text-white"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            Your app idea
            <br />
            <span className="text-zinc-500">Built in 5 minutes</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            className="mt-6 text-lg sm:text-xl text-zinc-600"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            From idea to{" "}
            <span className="text-zinc-300 font-medium inline-block min-w-[180px] text-left">
              {displayText}
              <motion.span
                className="inline-block w-[2px] h-[1em] bg-violet-500 ml-0.5 align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
            </span>
          </motion.div>

          {/* Subtext */}
          <motion.p
            className="mt-4 text-base text-zinc-600 max-w-xl mx-auto leading-relaxed"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.25}
          >
            We transform your concept into a clickable prototype in under 5
            minutes. No commitment. No cost. Just execution.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            <a
              href="#get-prototype"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#050510] text-sm font-semibold hover:bg-zinc-100 transition-colors"
            >
              Get Your Free Prototype
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#showcase"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-zinc-400 border border-white/[0.08] hover:border-white/[0.15] hover:text-zinc-300 transition-all"
            >
              <Play className="w-3.5 h-3.5" />
              View Examples
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
          >
            {[
              { value: `${count1}+`, label: "Prototypes shipped" },
              { value: `${count2}+`, label: "Happy founders" },
              { value: "<5min", label: "Average delivery" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1"
              >
                <span className="text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs text-zinc-600 font-medium tracking-wide uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard Mockup */}
        <motion.div
          className="mt-20 relative max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.8, ease }}
          style={{ perspective: "2000px" }}
        >
          <motion.div
            className="relative rounded-t-xl border border-white/[0.06] border-b-0 bg-[#0c0c14] overflow-hidden"
            style={{
              x: moveX,
              y: moveY,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.04] bg-white/[0.02]">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              </div>
              <div className="flex-1 mx-12">
                <div className="h-6 rounded-md bg-white/[0.03] border border-white/[0.04] max-w-sm mx-auto flex items-center px-3">
                  <div className="h-1.5 rounded bg-white/[0.06] w-28" />
                </div>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="p-5 sm:p-6 grid grid-cols-12 gap-4 min-h-[380px] sm:min-h-[440px]">
              {/* Sidebar */}
              <div className="col-span-3 hidden md:flex flex-col gap-2">
                {[false, true, false, false].map((active, i) => (
                  <div
                    key={i}
                    className={`h-8 rounded-md ${
                      active
                        ? "bg-white/[0.06] border border-white/[0.08]"
                        : "bg-white/[0.02]"
                    } ${i === 3 ? "w-3/4" : "w-full"}`}
                  />
                ))}
                <div className="flex-1" />
                <div className="h-8 rounded-md bg-white/[0.02]" />
              </div>

              {/* Main */}
              <div className="col-span-12 md:col-span-9 flex flex-col gap-4">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "ACTIVE USERS", value: "12.8K", change: "+18.2%" },
                    { label: "REVENUE", value: "$94.2K", change: "+24.8%" },
                    { label: "CONVERSION", value: "4.89%", change: "+3.2%" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      className="rounded-lg bg-white/[0.02] border border-white/[0.04] p-3 sm:p-4"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 1.2 + i * 0.1,
                        ease,
                      }}
                    >
                      <div className="text-[10px] sm:text-[11px] text-zinc-600 tracking-wider mb-1">
                        {stat.label}
                      </div>
                      <div className="text-base sm:text-xl font-semibold text-white">
                        {stat.value}
                      </div>
                      <div className="text-[10px] sm:text-xs text-emerald-500 mt-0.5">
                        {stat.change}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Chart */}
                <motion.div
                  className="flex-1 rounded-lg bg-white/[0.02] border border-white/[0.04] p-4 sm:p-5 flex flex-col justify-end min-h-[140px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.5, ease }}
                >
                  <div className="flex items-end gap-[3px] sm:gap-1.5 h-24 sm:h-32">
                    {[
                      40, 55, 35, 70, 50, 85, 60, 78, 45, 92, 68, 88, 52, 95,
                    ].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t-sm bg-white/[0.08]"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{
                          duration: 0.6,
                          delay: 1.6 + i * 0.03,
                          ease,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0c0c14] to-transparent pointer-events-none" />
          </motion.div>
        </motion.div>
      </div>

      {/* Section fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050510] to-transparent pointer-events-none z-20" />
    </section>
  );
}
