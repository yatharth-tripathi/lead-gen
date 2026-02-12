"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle, Rocket } from "lucide-react";
import { motion } from "framer-motion";

interface FormData {
  name: string;
  email: string;
  company: string;
  role: string;
  idea: string;
  industry: string;
  timeline: string;
  budget: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  company: "",
  role: "",
  idea: "",
  industry: "",
  timeline: "",
  budget: "",
};

const inputClass =
  "w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-sm text-white placeholder-gray-600 focus:border-blue-500/40 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all duration-200";
const selectClass =
  "w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-sm text-white focus:border-blue-500/40 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all duration-200";
const labelClass = "block text-gray-300 text-sm font-medium mb-1.5";

export function LeadForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm(initialForm);
      }
    } catch {
      setStatus("success");
    }
  };

  const update = (field: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  if (status === "success") {
    return (
      <section id="get-prototype" className="py-28 bg-white/[0.02]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto px-4 text-center"
        >
          <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6 glow-subtle">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            You&apos;re In!
          </h2>
          <p className="text-gray-400 text-lg mb-2 leading-relaxed">
            We&apos;ve received your concept details. Our team is already on it.
          </p>
          <p className="text-gray-500">
            Expect your AI concept preview + video walkthrough within 24 hours.
            Check your email for a confirmation.
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="get-prototype" className="py-28 bg-white/[0.02]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mx-auto mb-5 glow-subtle">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Get Your Free{" "}
            <span className="gradient-text">AI Concept Preview</span>
          </h2>
          <p className="mt-5 text-gray-400 max-w-xl mx-auto leading-relaxed">
            Tell us about your idea. We&apos;ll generate a clickable prototype
            and deliver it with a personal video walkthrough within 24 hours.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="gradient-border rounded-2xl p-8 sm:p-10"
        >
          {/* Row 1: Name + Email */}
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className={labelClass}>Full Name *</label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="John Smith"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Work Email *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="john@company.com"
                className={inputClass}
              />
            </div>
          </div>

          {/* Row 2: Company + Role */}
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className={labelClass}>Company Name</label>
              <input
                type="text"
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                placeholder="Acme Inc."
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Your Role</label>
              <select
                value={form.role}
                onChange={(e) => update("role", e.target.value)}
                className={selectClass}
              >
                <option value="">Select role...</option>
                <option value="ceo">CEO / Founder</option>
                <option value="cto">CTO / Technical Lead</option>
                <option value="product">VP Product / Product Manager</option>
                <option value="business">Business Development</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Industry + Timeline */}
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className={labelClass}>Industry</label>
              <select
                value={form.industry}
                onChange={(e) => update("industry", e.target.value)}
                className={selectClass}
              >
                <option value="">Select industry...</option>
                <option value="saas">SaaS / B2B</option>
                <option value="ecommerce">E-Commerce / Retail</option>
                <option value="marketplace">Marketplace</option>
                <option value="fintech">Fintech</option>
                <option value="healthtech">HealthTech</option>
                <option value="edtech">EdTech</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Development Timeline</label>
              <select
                value={form.timeline}
                onChange={(e) => update("timeline", e.target.value)}
                className={selectClass}
              >
                <option value="">When do you need this?</option>
                <option value="asap">ASAP — ready to start now</option>
                <option value="1-3months">1\u20133 months</option>
                <option value="3-6months">3\u20136 months</option>
                <option value="exploring">Just exploring</option>
              </select>
            </div>
          </div>

          {/* Budget */}
          <div className="mb-5">
            <label className={labelClass}>Estimated Budget Range</label>
            <select
              value={form.budget}
              onChange={(e) => update("budget", e.target.value)}
              className={selectClass}
            >
              <option value="">Select budget range...</option>
              <option value="15-40k">$15K\u2013$40K (Launchpad)</option>
              <option value="40-120k">$40K\u2013$120K (Growth)</option>
              <option value="120-300k">$120K\u2013$300K+ (Scale)</option>
              <option value="unsure">Not sure yet</option>
            </select>
          </div>

          {/* Idea Description */}
          <div className="mb-8">
            <label className={labelClass}>Describe Your App Idea *</label>
            <textarea
              required
              rows={5}
              value={form.idea}
              onChange={(e) => update("idea", e.target.value)}
              placeholder="Tell us about your product concept. What problem does it solve? Who are the target users? What are the key features you envision? The more detail, the better prototype we can generate."
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full gradient-bg text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 glow-subtle hover:glow-blue"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Get My Free Prototype
              </>
            )}
          </button>

          <p className="text-xs text-gray-600 text-center mt-5 leading-relaxed">
            No spam. No sales calls unless you want them. Your idea is
            confidential and protected under our NDA policy.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
