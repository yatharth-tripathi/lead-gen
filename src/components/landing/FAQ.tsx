"use client";

import { useState } from "react";
import { Plus, Minus, Search, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
  category: "prototype" | "production" | "process" | "general";
}

const faqData: FAQItem[] = [
  {
    question: "Is the AI prototype really free?",
    answer:
      "Yes, 100% free. We generate a concept preview of your idea at no cost. There's no hidden fee, no credit card required, and zero obligation to work with us. We do this because it's the best way to show you what we can build — and to demonstrate our commitment to transparency.",
    category: "prototype",
  },
  {
    question:
      "What's the difference between the AI prototype and a production build?",
    answer:
      "The AI prototype is a visual concept preview — it shows what your app could look like and how users would interact with it. It uses mock data, has no real backend, no security, and isn't production-ready. Think of it as an interactive high-fidelity mockup. Production builds include real databases, authentication, security compliance, performance optimization, and everything needed to handle real users at scale.",
    category: "prototype",
  },
  {
    question: "How long does it take to receive my AI prototype?",
    answer:
      "Most prototypes are delivered within 24 hours of you submitting the request form. Complex concepts or those requiring additional research may take up to 48 hours. You'll receive a personalized video walkthrough explaining every feature, plus a live link you can explore and share with your team or investors.",
    category: "prototype",
  },
  {
    question:
      "Can I use the prototype to raise funding or pitch investors?",
    answer:
      "Absolutely. The prototype is a powerful tool for communicating your vision to investors — many of our clients have successfully used their prototypes in pitch decks and investor meetings. We recommend being transparent that it's an AI-generated concept preview, not production software.",
    category: "prototype",
  },
  {
    question:
      "What happens after I receive the prototype? Am I committed to anything?",
    answer:
      "Nothing. There's zero commitment. You can use the prototype to validate your idea, get feedback, or simply explore what's possible. If you decide to build the production version, we'll schedule a discovery call to discuss requirements, timeline, and pricing. But you're under no obligation whatsoever.",
    category: "process",
  },
  {
    question: "How long do prototype links stay active?",
    answer:
      "Prototype preview links remain active for 7 days after delivery. This gives you time to review, share with stakeholders, and gather feedback. If you need an extension, just reach out — we're happy to accommodate.",
    category: "prototype",
  },
  {
    question: "What technology stack do you use for production builds?",
    answer:
      "We primarily work with Next.js/React for frontend, Node.js for backend, PostgreSQL for databases, and deploy on AWS or Vercel depending on requirements. That said, we're not locked into any single stack — we choose the best tools for your specific project.",
    category: "production",
  },
  {
    question: "Do I own the intellectual property and source code?",
    answer:
      "Yes. You own 100% of the intellectual property, source code, designs, and everything we create for your project. Upon final payment, we transfer all code repositories, documentation, and assets to you.",
    category: "production",
  },
  {
    question: "How does pricing work? Do I pay everything upfront?",
    answer:
      "Never. We use milestone-based billing — you pay as we deliver verified results. A typical project might have 4-6 milestones. You review and approve each milestone before we move forward. This protects you and keeps us accountable.",
    category: "production",
  },
  {
    question: "What industries do you work with?",
    answer:
      "We've built products across SaaS, e-commerce, fintech, healthcare, education, real estate, and more. Our process is designed to work for any industry. If you're unsure whether we're a fit, request a prototype and let's explore together.",
    category: "general",
  },
  {
    question: "Can I see examples of your production work?",
    answer:
      "Yes. Every prototype delivery includes a link to our production portfolio showcasing real client projects we've launched. We also provide case studies with metrics on performance, user growth, and business outcomes.",
    category: "general",
  },
  {
    question:
      "What if I only have a rough idea? Do I need detailed specs?",
    answer:
      "Not at all. Most of our clients start with a rough concept — that's exactly what the prototype is for. Describe your idea in a few sentences, tell us the core problem you're solving, and we'll create a visual concept that brings it to life.",
    category: "general",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "prototype", label: "Prototype" },
    { id: "production", label: "Production" },
    { id: "process", label: "Process" },
    { id: "general", label: "General" },
  ];

  const filteredFAQs = faqData.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="faq" className="relative py-20 overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs text-zinc-600 tracking-[0.2em] uppercase font-medium mb-4">
            Got Questions?
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about our AI prototypes and production
            builds.
          </p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10 space-y-4"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-zinc-950/80 border border-white/[0.06] text-white placeholder-zinc-600 focus:outline-none focus:border-white/[0.12] transition-all duration-300 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-white/[0.08] text-white border border-white/[0.1]"
                    : "text-zinc-500 hover:text-zinc-300 border border-white/[0.04] hover:border-white/[0.08]"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="w-10 h-10 text-zinc-700 mx-auto mb-3" />
              <p className="text-zinc-500 text-sm">
                No questions found. Try a different search.
              </p>
            </div>
          ) : (
            filteredFAQs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className={`rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-white/[0.1] bg-white/[0.02]"
                      : "border-white/[0.04] hover:border-white/[0.08]"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-start justify-between gap-4 p-5 text-left"
                  >
                    <span
                      className={`flex-1 font-medium text-sm leading-relaxed transition-colors duration-300 ${
                        isOpen ? "text-white" : "text-zinc-300"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <div
                      className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        isOpen ? "bg-white/[0.08]" : "bg-white/[0.03]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-white" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-zinc-500" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: {
                            height: {
                              duration: 0.3,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            },
                            opacity: { duration: 0.25, delay: 0.05 },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: { duration: 0.25 },
                            opacity: { duration: 0.15 },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5">
                          <div className="h-px w-full bg-white/[0.04] mb-4" />
                          <p className="text-sm text-zinc-400 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <div className="inline-flex items-center gap-4 p-5 rounded-xl border border-white/[0.06] bg-zinc-950/50">
            <HelpCircle className="w-8 h-8 text-zinc-600 flex-shrink-0" />
            <div className="text-left">
              <h3 className="text-sm font-semibold text-white mb-1">
                Still have questions?
              </h3>
              <a
                href="#get-prototype"
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                Contact us — we respond within 24 hours
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
