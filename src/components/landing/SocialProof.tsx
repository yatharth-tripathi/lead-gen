"use client";

import { motion, useInView } from "framer-motion";
import { Star, Quote, TrendingUp, Users, Clock, DollarSign } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 150,
    suffix: "+",
    label: "Prototypes Delivered",
    icon: TrendingUp,
    gradient: "from-violet-500 to-fuchsia-500",
    glow: "violet",
  },
  {
    value: 42,
    suffix: "%",
    label: "Conversion to Call",
    icon: Users,
    gradient: "from-blue-500 to-cyan-500",
    glow: "blue",
  },
  {
    value: 24,
    suffix: "hr",
    label: "Average Delivery",
    icon: Clock,
    gradient: "from-emerald-500 to-teal-500",
    glow: "emerald",
  },
  {
    value: 0,
    suffix: "",
    label: "Upfront Cost",
    prefix: "$",
    icon: DollarSign,
    gradient: "from-amber-500 to-orange-500",
    glow: "amber",
  },
];

const companies = [
  "Stripe",
  "Linear",
  "Vercel",
  "Notion",
  "Figma",
  "Slack",
  "Discord",
  "GitHub",
  "Shopify",
  "Amplitude",
];

const testimonials = [
  {
    quote:
      "They showed up with a working prototype of our idea before we even had a first call. That level of initiative sold us immediately.",
    name: "Sarah Chen",
    title: "CEO, TaskFlow",
    avatar: "SC",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    quote:
      "The AI concept preview helped us validate our idea with investors. We went from prototype to funded in 6 weeks.",
    name: "Marcus Johnson",
    title: "Founder, PayBridge",
    avatar: "MJ",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    quote:
      "We were about to hire 3 developers. Instead, their agency delivered our MVP in 5 weeks for a fraction of the cost.",
    name: "Elena Rodriguez",
    title: "VP Product, HealthSync",
    avatar: "ER",
    gradient: "from-emerald-500 to-teal-500",
  },
];

function useCounter(target: number, duration: number = 2) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min(
        (timestamp - startTime) / (duration * 1000),
        1
      );
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, target, duration]);

  return { count, ref };
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[0];
  index: number;
}) {
  const { count, ref } = useCounter(stat.value, 2);
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="relative group"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-zinc-950/50 p-8 transition-all duration-500 hover:border-white/[0.12]">
        {/* Subtle gradient bg on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-700`}
        />

        {/* Icon */}
        <div className="mb-5">
          <div
            className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg`}
          >
            <Icon className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Number */}
        <div className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-2">
          {"prefix" in stat && stat.prefix}
          {count}
          {stat.suffix}
        </div>

        {/* Label */}
        <div className="text-sm text-zinc-500 tracking-wide uppercase font-medium">
          {stat.label}
        </div>

        {/* Top highlight line */}
        <div
          className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-40 transition-opacity duration-500`}
        />
      </div>
    </motion.div>
  );
}

function LogoMarquee() {
  const duplicatedCompanies = [...companies, ...companies];

  return (
    <div className="relative overflow-hidden py-10">
      <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[#050510] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[#050510] to-transparent z-10" />

      <motion.div
        animate={{ x: [0, -50 + "%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
        className="flex gap-20"
      >
        {duplicatedCompanies.map((company, index) => (
          <div
            key={`${company}-${index}`}
            className="flex-shrink-0 text-zinc-600 text-xl font-semibold tracking-tight hover:text-zinc-400 transition-colors duration-500 select-none"
          >
            {company}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="h-full"
    >
      <div className="relative h-full rounded-2xl border border-white/[0.06] bg-zinc-950/50 p-8 flex flex-col justify-between group hover:border-white/[0.12] transition-all duration-500">
        {/* Quote mark */}
        <div className="mb-6">
          <Quote className="w-8 h-8 text-zinc-700" />
        </div>

        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-amber-400 text-amber-400"
            />
          ))}
        </div>

        {/* Quote text */}
        <p className="text-zinc-300 leading-relaxed text-[15px] mb-8 flex-grow">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
          <div
            className={`w-11 h-11 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white text-sm font-bold`}
          >
            {testimonial.avatar}
          </div>
          <div>
            <div className="font-semibold text-white text-sm">
              {testimonial.name}
            </div>
            <div className="text-xs text-zinc-500">{testimonial.title}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function SocialProof() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Top fade for seamless transition from Hero */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#050510] to-transparent z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-28">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Trusted by */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-28"
        >
          <div className="text-center mb-4">
            <p className="text-xs text-zinc-600 tracking-[0.2em] uppercase font-medium">
              Trusted by teams at
            </p>
          </div>
          <LogoMarquee />
        </motion.div>

        {/* Divider */}
        <div className="relative mb-28">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>

        {/* Testimonials header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-xs text-zinc-600 tracking-[0.2em] uppercase font-medium mb-4">
            What our clients say
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Loved by{" "}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              founders
            </span>
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050510] to-transparent" />
    </section>
  );
}
