"use client";

import { useState, useRef } from "react";
import {
  Send,
  Loader2,
  CheckCircle,
  Rocket,
  ArrowRight,
  ArrowLeft,
  User,
  Briefcase,
  Lightbulb,
  Shield,
  Zap,
  Clock,
  CreditCard,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

function FormInput({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  error,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-400 mb-2">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border ${
          error
            ? "border-red-500/40 focus:border-red-500/60"
            : "border-white/[0.06] focus:border-white/[0.15]"
        } text-white text-sm placeholder-zinc-600 focus:outline-none transition-colors duration-200`}
      />
      {error && (
        <p className="text-red-400 text-xs mt-1.5">{error}</p>
      )}
    </div>
  );
}

function FormSelect({
  label,
  value,
  onChange,
  options,
  required = false,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  error?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selectedLabel = options.find((o) => o.value === value)?.label;

  return (
    <div ref={ref} className="relative">
      <label className="block text-xs font-medium text-zinc-400 mb-2">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border ${
          error
            ? "border-red-500/40"
            : isOpen
            ? "border-white/[0.15]"
            : "border-white/[0.06]"
        } text-sm text-left transition-colors duration-200 flex items-center justify-between`}
      >
        <span className={value ? "text-white" : "text-zinc-600"}>
          {selectedLabel || "Select..."}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-1.5 bg-zinc-900 border border-white/[0.08] rounded-xl overflow-hidden shadow-2xl"
          >
            {options
              .filter((o) => o.value !== "")
              .map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors duration-150 ${
                    value === option.value
                      ? "bg-violet-500/10 text-violet-400"
                      : "text-zinc-300 hover:bg-white/[0.04]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="text-red-400 text-xs mt-1.5">{error}</p>
      )}
    </div>
  );
}

function FormTextarea({
  label,
  value,
  onChange,
  required = false,
  error,
  maxLength = 500,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  maxLength?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-400 mb-2">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={5}
        maxLength={maxLength}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border ${
          error
            ? "border-red-500/40 focus:border-red-500/60"
            : "border-white/[0.06] focus:border-white/[0.15]"
        } text-white text-sm placeholder-zinc-600 focus:outline-none transition-colors duration-200 resize-none`}
      />
      <div className="flex justify-between items-center mt-1.5">
        {error ? (
          <p className="text-red-400 text-xs">{error}</p>
        ) : (
          <span />
        )}
        <span
          className={`text-xs ${
            value.length > maxLength * 0.9
              ? "text-amber-400"
              : "text-zinc-600"
          }`}
        >
          {value.length}/{maxLength}
        </span>
      </div>
    </div>
  );
}

const steps = [
  { icon: User, label: "Contact" },
  { icon: Briefcase, label: "Profile" },
  { icon: Lightbulb, label: "Vision" },
];

export function LeadForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormData, string>>
  >({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );
  const formRef = useRef<HTMLDivElement>(null);

  const totalSteps = 3;

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (step === 1) {
      if (!form.name.trim()) newErrors.name = "Name is required";
      if (!form.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        newErrors.email = "Invalid email format";
      }
    }

    if (step === 3) {
      if (!form.idea.trim()) newErrors.idea = "Please describe your idea";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goToNextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
        formRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  };

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && currentStep < totalSteps) {
      e.preventDefault();
      goToNextStep();
    }
  };

  if (status === "success") {
    return (
      <section id="get-prototype" className="relative py-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto px-4 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            You&apos;re All Set
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-zinc-300 mb-3"
          >
            Your prototype is on its way
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-zinc-500 max-w-lg mx-auto leading-relaxed"
          >
            We&apos;ve received your concept details and our AI is already
            analyzing your idea. Expect a clickable prototype + personalized
            video walkthrough in your inbox within 24 hours.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-sm text-violet-400"
          >
            Check your email for confirmation
          </motion.p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="get-prototype" className="relative py-20 overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <Rocket className="w-7 h-7 text-white" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Get Your Free{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              AI Prototype
            </span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Turn your idea into a clickable prototype with AI-powered video
            walkthrough. Delivered in 24 hours. No credit card required.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          ref={formRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <form
            onSubmit={handleSubmit}
            onKeyDown={handleKeyDown}
            className="rounded-2xl border border-white/[0.06] bg-zinc-950/50 p-8 sm:p-10"
          >
            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-medium text-zinc-500">
                  Step {currentStep} of {totalSteps}
                </span>
                <span className="text-xs text-zinc-600">
                  {currentStep === 1 && "Quick start"}
                  {currentStep === 2 && "About you"}
                  {currentStep === 3 && "Your vision"}
                </span>
              </div>
              <div className="h-1 bg-white/[0.04] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{
                    width: `${(currentStep / totalSteps) * 100}%`,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Step Indicators */}
            <div className="flex justify-center gap-6 mb-8">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center gap-1.5 transition-opacity duration-300 ${
                    currentStep >= index + 1 ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      currentStep >= index + 1
                        ? "bg-gradient-to-br from-violet-500 to-fuchsia-500"
                        : "bg-white/[0.04] border border-white/[0.06]"
                    }`}
                  >
                    <step.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[11px] text-zinc-500">
                    {step.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Form Steps */}
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-1">
                      Let&apos;s get started
                    </h3>
                    <p className="text-sm text-zinc-500">
                      Just need your name and email to begin
                    </p>
                  </div>

                  <FormInput
                    label="Full Name"
                    value={form.name}
                    onChange={(val) => update("name", val)}
                    required
                    error={errors.name}
                    placeholder="John Smith"
                  />

                  <FormInput
                    label="Work Email"
                    value={form.email}
                    onChange={(val) => update("email", val)}
                    type="email"
                    required
                    error={errors.email}
                    placeholder="john@company.com"
                  />

                  <button
                    type="button"
                    onClick={goToNextStep}
                    className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-1">
                      Tell us about yourself
                    </h3>
                    <p className="text-sm text-zinc-500">
                      Help us personalize your prototype
                    </p>
                  </div>

                  <FormInput
                    label="Company Name"
                    value={form.company}
                    onChange={(val) => update("company", val)}
                    placeholder="Acme Inc."
                  />

                  <FormSelect
                    label="Your Role"
                    value={form.role}
                    onChange={(val) => update("role", val)}
                    options={[
                      { value: "", label: "Select your role..." },
                      { value: "ceo", label: "CEO / Founder" },
                      { value: "cto", label: "CTO / Technical Lead" },
                      {
                        value: "product",
                        label: "VP Product / Product Manager",
                      },
                      { value: "business", label: "Business Development" },
                      { value: "other", label: "Other" },
                    ]}
                  />

                  <FormSelect
                    label="Industry"
                    value={form.industry}
                    onChange={(val) => update("industry", val)}
                    options={[
                      { value: "", label: "Select industry..." },
                      { value: "saas", label: "SaaS / B2B" },
                      { value: "ecommerce", label: "E-Commerce / Retail" },
                      { value: "marketplace", label: "Marketplace" },
                      { value: "fintech", label: "Fintech" },
                      { value: "healthtech", label: "HealthTech" },
                      { value: "edtech", label: "EdTech" },
                      { value: "other", label: "Other" },
                    ]}
                  />

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goToPrevStep}
                      className="flex-1 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white text-sm font-semibold hover:bg-white/[0.06] transition-colors flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={goToNextStep}
                      className="flex-[2] py-3.5 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-1">
                      Describe your vision
                    </h3>
                    <p className="text-sm text-zinc-500">
                      The more detail you provide, the better your prototype
                    </p>
                  </div>

                  <FormTextarea
                    label="Your App Idea"
                    value={form.idea}
                    onChange={(val) => update("idea", val)}
                    required
                    error={errors.idea}
                    placeholder="Tell us about your product concept. What problem does it solve? Who are the target users? What are the key features you envision?"
                    maxLength={500}
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormSelect
                      label="Timeline"
                      value={form.timeline}
                      onChange={(val) => update("timeline", val)}
                      options={[
                        { value: "", label: "When do you need this?" },
                        { value: "asap", label: "ASAP" },
                        { value: "1-3months", label: "1-3 months" },
                        { value: "3-6months", label: "3-6 months" },
                        { value: "exploring", label: "Just exploring" },
                      ]}
                    />

                    <FormSelect
                      label="Budget Range"
                      value={form.budget}
                      onChange={(val) => update("budget", val)}
                      options={[
                        { value: "", label: "Select budget range..." },
                        { value: "15-40k", label: "$15K-$40K" },
                        { value: "40-120k", label: "$40K-$120K" },
                        { value: "120-300k", label: "$120K-$300K+" },
                        { value: "unsure", label: "Not sure yet" },
                      ]}
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={goToPrevStep}
                      className="flex-1 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white text-sm font-semibold hover:bg-white/[0.06] transition-colors flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="flex-[2] py-4 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-bold transition-opacity hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Get My Free Prototype
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Trust Badges */}
            <div className="mt-10 pt-8 border-t border-white/[0.04]">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                {[
                  { icon: Zap, label: "100% Free" },
                  { icon: CreditCard, label: "No Credit Card" },
                  { icon: Clock, label: "24hr Delivery" },
                  { icon: Shield, label: "NDA Protected" },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="w-9 h-9 bg-white/[0.03] border border-white/[0.06] rounded-lg flex items-center justify-center">
                      <badge.icon className="w-4 h-4 text-violet-400" />
                    </div>
                    <span className="text-[11px] text-zinc-500 font-medium">
                      {badge.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-zinc-700 text-center mt-6 leading-relaxed max-w-md mx-auto">
                No spam. No sales calls unless you want them. Your idea is
                confidential and protected under our NDA policy.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
