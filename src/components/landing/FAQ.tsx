"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Is the AI prototype really free?",
    a: "Yes, 100%. We generate a concept preview of your idea at no cost. There\u2019s no hidden fee, no credit card required, and no obligation to work with us. We do this because it\u2019s the best way to show you what we can build.",
  },
  {
    q: "What\u2019s the difference between the AI prototype and a real product?",
    a: "The AI prototype is a visual concept preview \u2014 it shows what your app could look like and how users would interact with it. It uses mock data, has no real backend, no security, and isn\u2019t production-ready. Think of it as an interactive mockup, not a finished product. Our comparison document (included with every delivery) explains every difference in detail.",
  },
  {
    q: "How long does it take to receive my prototype?",
    a: "Most prototypes are delivered within 24 hours of you submitting the form. Complex concepts may take up to 48 hours. You\u2019ll receive a personal video walkthrough and a live link to explore.",
  },
  {
    q: "Can I use the prototype to raise funding?",
    a: "The prototype can help you communicate your vision to investors, but we recommend being transparent that it\u2019s an AI-generated concept preview. Many of our clients have successfully used their prototypes in pitch decks and investor meetings \u2014 it\u2019s a powerful way to show rather than tell.",
  },
  {
    q: "What if I want to build the real product?",
    a: "That\u2019s where we shine. We\u2019ll schedule a discovery call to understand your full requirements, then provide a detailed proposal with timeline, budget, and milestone plan. Every production engagement starts with the insights from your prototype phase.",
  },
  {
    q: "Do you keep the prototype live forever?",
    a: "Prototype links are active for 7 days after delivery. This ensures you have time to review and share with stakeholders without the preview being confused with a live product. If you need an extension, just ask.",
  },
  {
    q: "What tech stack do you use for production builds?",
    a: "We primarily work with Next.js/React, Node.js, PostgreSQL, and deploy on AWS/Vercel. We choose the best tools for each project \u2014 we\u2019re not locked into any single stack. During the discovery call, we\u2019ll recommend the ideal architecture for your specific needs.",
  },
  {
    q: "Can I see examples of your production work?",
    a: "Absolutely. Every prototype delivery includes a link to our production portfolio so you can see the clear difference between an AI concept and our real engineering work. We want you to see exactly what production quality looks like.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 bg-transparent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`glass-card rounded-xl overflow-hidden transition-colors duration-300 ${
                openIndex === i
                  ? "border border-white/[0.1]"
                  : "border border-white/[0.06]"
              }`}
            >
              <button
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:bg-white/[0.02] transition-colors duration-200"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-medium text-sm sm:text-[15px] text-white pr-4 leading-relaxed">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-gray-500 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-gray-400 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
