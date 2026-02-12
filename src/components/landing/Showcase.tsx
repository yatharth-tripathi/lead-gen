"use client";

import {
  BarChart3,
  ShoppingCart,
  Users,
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const showcases = [
  {
    id: "saas",
    title: "SaaS Dashboard",
    category: "B2B SaaS Platform",
    description:
      "Analytics dashboard with user management, billing integration, and real-time data visualization.",
    icon: BarChart3,
    gradient: "from-blue-500 to-cyan-500",
    features: [
      "Real-time analytics charts",
      "User management system",
      "Role-based access control",
      "Payment integration (Stripe)",
      "API webhooks dashboard",
      "Team collaboration tools",
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Store",
    category: "Retail / Direct-to-Consumer",
    description:
      "Modern storefront with product catalog, shopping cart, checkout flow, and order tracking.",
    icon: ShoppingCart,
    gradient: "from-violet-500 to-fuchsia-500",
    features: [
      "Product catalog & search",
      "Shopping cart with persistence",
      "Secure checkout flow",
      "Order tracking system",
      "Customer reviews & ratings",
      "Inventory management",
    ],
  },
  {
    id: "marketplace",
    title: "Marketplace Platform",
    category: "Two-Sided Marketplace",
    description:
      "Buyer and seller dashboards, listing management, messaging, and transaction flow.",
    icon: Users,
    gradient: "from-amber-500 to-orange-500",
    features: [
      "Dual user dashboards (buyer/seller)",
      "Listing creation & management",
      "In-app messaging system",
      "Transaction & escrow flow",
      "Reviews & reputation system",
      "Advanced search & filters",
    ],
  },
];

function TabSwitcher({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (id: string) => void;
}) {
  return (
    <div className="relative inline-flex rounded-xl border border-white/[0.06] bg-zinc-950/80 p-1">
      {showcases.map((showcase) => {
        const isActive = activeTab === showcase.id;
        const Icon = showcase.icon;

        return (
          <button
            key={showcase.id}
            onClick={() => setActiveTab(showcase.id)}
            className={`relative px-5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-300 flex items-center gap-2 ${
              isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeShowcaseTab"
                className="absolute inset-0 bg-white/[0.06] rounded-lg border border-white/[0.08]"
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 35,
                }}
              />
            )}
            <Icon className="w-4 h-4 relative z-10" />
            <span className="relative z-10">{showcase.title}</span>
          </button>
        );
      })}
    </div>
  );
}

function BrowserChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-2xl border border-white/[0.06] overflow-hidden bg-zinc-950/80">
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.04] bg-zinc-900/50">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        </div>
        <div className="flex-1 ml-3">
          <div className="bg-zinc-800/60 rounded-md px-3 py-1 max-w-xs">
            <span className="text-[11px] text-zinc-500 font-mono">
              prototype.protolaunch.com
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative">{children}</div>
    </div>
  );
}

function MockupPreview({
  showcase,
}: {
  showcase: (typeof showcases)[0];
}) {
  const Icon = showcase.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative"
    >
      <BrowserChrome>
        <div
          className={`relative bg-gradient-to-br ${showcase.gradient} overflow-hidden`}
          style={{ minHeight: "380px", padding: "2rem" }}
        >
          {/* Mesh gradient overlay */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.08) 0%, transparent 50%)",
            }}
          />

          {/* Mockup content */}
          <div className="relative bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20">
            {/* Header */}
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">
                    {showcase.title}
                  </div>
                  <div className="text-white/50 text-[11px]">
                    {showcase.category}
                  </div>
                </div>
              </div>
            </div>

            {/* Grid mockup */}
            <div className="grid grid-cols-2 gap-3">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-white/10 rounded-lg p-3.5 border border-white/10"
                >
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-7 h-7 rounded-md bg-white/20" />
                    <div className="flex-1">
                      <div className="h-1.5 bg-white/25 rounded-full w-3/4 mb-1" />
                      <div className="h-1.5 bg-white/15 rounded-full w-1/2" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1 bg-white/15 rounded-full w-full" />
                    <div className="h-1 bg-white/10 rounded-full w-5/6" />
                    <div className="h-1 bg-white/[0.07] rounded-full w-2/3" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* AI badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-6 right-6 bg-white/15 backdrop-blur-md rounded-lg px-3 py-1.5 border border-white/20"
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span className="text-white text-xs font-medium">
                AI Generated
              </span>
            </div>
          </motion.div>
        </div>
      </BrowserChrome>
    </motion.div>
  );
}

export function Showcase() {
  const [activeTab, setActiveTab] = useState(showcases[0].id);
  const activeShowcase = showcases.find((s) => s.id === activeTab)!;

  return (
    <section
      id="showcase"
      className="relative py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-14"
        >
          <p className="text-xs text-zinc-600 tracking-[0.2em] uppercase font-medium mb-4">
            Real Examples
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Example{" "}
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Prototypes
            </span>
          </h2>

          <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            See what your AI concept preview could look like.{" "}
            <span className="text-zinc-300">
              Each built in under 30 minutes.
            </span>
          </p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <TabSwitcher activeTab={activeTab} setActiveTab={setActiveTab} />
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Mockup */}
          <AnimatePresence mode="wait">
            <MockupPreview key={activeTab} showcase={activeShowcase} />
          </AnimatePresence>

          {/* Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{
                duration: 0.5,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              {/* Category */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mb-4"
              >
                <span className="text-xs text-zinc-500 tracking-wider uppercase">
                  {activeShowcase.category}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="text-3xl font-bold text-white mb-4 tracking-tight"
              >
                {activeShowcase.title}
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-zinc-400 text-base leading-relaxed mb-8"
              >
                {activeShowcase.description}
              </motion.p>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="mb-8"
              >
                <p className="text-xs font-semibold text-zinc-600 mb-4 tracking-[0.15em] uppercase">
                  Included Features
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeShowcase.features.map((feature, i) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + i * 0.04 }}
                      className="flex items-center gap-3"
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-gradient-to-br ${activeShowcase.gradient} flex items-center justify-center flex-shrink-0`}
                      >
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm text-zinc-300">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <a
                  href="#get-prototype"
                  className={`inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r ${activeShowcase.gradient} rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity duration-300 shadow-lg`}
                >
                  Build Something Like This
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
