"use client";

import {
  BarChart3,
  ShoppingCart,
  Users,
  LayoutDashboard,
  CreditCard,
  Package,
} from "lucide-react";
import { motion } from "framer-motion";

const showcases = [
  {
    title: "SaaS Dashboard",
    category: "B2B SaaS",
    description:
      "Analytics dashboard with user management, billing integration, and real-time data visualization.",
    screens: ["Dashboard", "Users", "Analytics", "Settings"],
    icon: BarChart3,
    color: "from-blue-500 to-cyan-500",
    categoryColor: "text-blue-400",
    features: [
      "Real-time charts",
      "User management",
      "Role-based access",
      "API integrations",
    ],
  },
  {
    title: "E-Commerce Store",
    category: "Retail / DTC",
    description:
      "Modern storefront with product catalog, cart, checkout flow, and order tracking.",
    screens: ["Homepage", "Products", "Cart", "Checkout"],
    icon: ShoppingCart,
    color: "from-purple-500 to-pink-500",
    categoryColor: "text-purple-400",
    features: [
      "Product catalog",
      "Shopping cart",
      "Payment flow",
      "Order tracking",
    ],
  },
  {
    title: "Marketplace Platform",
    category: "Two-Sided Marketplace",
    description:
      "Buyer and seller dashboards, listing management, messaging, and transaction flow.",
    screens: ["Browse", "Listing", "Dashboard", "Messages"],
    icon: Users,
    color: "from-orange-500 to-red-500",
    categoryColor: "text-orange-400",
    features: [
      "Dual dashboards",
      "Listing management",
      "In-app messaging",
      "Reviews system",
    ],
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

export function Showcase() {
  return (
    <section id="showcase" className="py-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Example <span className="gradient-text">Prototypes</span>
          </h2>
          <p className="mt-5 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Here&apos;s what your AI concept preview could look like. Each built
            in under 30 minutes.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-6"
        >
          {showcases.map((s) => (
            <motion.div
              key={s.title}
              variants={itemVariants}
              className="glass-card card-hover rounded-2xl overflow-hidden group"
            >
              {/* Preview header */}
              <div
                className={`bg-gradient-to-br ${s.color} p-6 relative overflow-hidden`}
              >
                {/* Decorative glow */}
                <div className="absolute inset-0 bg-black/10" />

                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20">
                  AI Concept Preview
                </div>

                {/* Mock screen wireframe */}
                <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-4 mt-5 border border-white/10">
                  <div className="flex items-center gap-2 mb-3">
                    <s.icon className="w-5 h-5 text-white" />
                    <span className="text-white text-sm font-medium">
                      {s.title}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[LayoutDashboard, CreditCard, Package, Users].map(
                      (Icon, i) => (
                        <div
                          key={i}
                          className="bg-white/10 rounded-lg p-3 flex items-center gap-2"
                        >
                          <Icon className="w-4 h-4 text-white/70" />
                          <div className="flex-1">
                            <div className="h-2 bg-white/20 rounded-full w-full mb-1" />
                            <div className="h-2 bg-white/10 rounded-full w-2/3" />
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <div className={`text-xs font-semibold ${s.categoryColor} mb-2 tracking-wide uppercase`}>
                  {s.category}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-400 mb-5 leading-relaxed">
                  {s.description}
                </p>

                {/* Screen tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {s.screens.map((screen) => (
                    <span
                      key={screen}
                      className="px-3 py-1 bg-white/[0.04] backdrop-blur rounded-lg text-xs text-gray-400 border border-white/[0.06]"
                    >
                      {screen}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="border-t border-white/[0.06] pt-5">
                  <div className="text-[11px] font-semibold text-gray-600 mb-3 tracking-wider uppercase">
                    Included in Preview
                  </div>
                  <ul className="grid grid-cols-2 gap-2">
                    {s.features.map((f) => (
                      <li
                        key={f}
                        className="text-xs text-gray-500 flex items-center gap-2"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
