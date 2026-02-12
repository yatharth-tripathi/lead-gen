"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "next/navigation";
import {
  Clock,
  ExternalLink,
  Calendar,
  AlertTriangle,
  Rocket,
  Lock,
  Heart,
  Send,
  CheckCircle,
  Loader2,
  Code,
  Palette,
  Layout,
  Sparkles,
  RefreshCw,
} from "lucide-react";

interface PrototypeData {
  id: string;
  name: string;
  company: string | null;
  industry: string | null;
  idea: string;
  prototype_url: string | null;
  status: string;
  is_expired: boolean;
  expires_at: string | null;
  created_at: string;
  days_until_expiration: number;
  generation_status?: string;
}

const buildSteps = [
  { icon: Code, label: "Analyzing your idea", duration: 4000 },
  { icon: Layout, label: "Designing page structure", duration: 6000 },
  { icon: Palette, label: "Crafting UI components", duration: 8000 },
  { icon: Sparkles, label: "Polishing interactions", duration: 10000 },
];

const MAX_POLL_TIME = 5 * 60 * 1000; // 5 minute timeout

export default function PreviewPage() {
  const params = useParams();
  const [data, setData] = useState<PrototypeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [generationTriggered, setGenerationTriggered] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [currentBuildStep, setCurrentBuildStep] = useState(0);
  const [showInterest, setShowInterest] = useState(false);
  const [interestSent, setInterestSent] = useState(false);
  const [interestMessage, setInterestMessage] = useState("");
  const [sendingInterest, setSendingInterest] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const buildStepRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pollStartRef = useRef<number>(0);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(`/api/prototype/${params.id}`);
      if (res.ok) {
        const json = await res.json();
        return json.data as PrototypeData;
      }
    } catch {
      // Network error
    }
    return null;
  }, [params.id]);

  // Initial load
  useEffect(() => {
    async function load() {
      const result = await fetchData();
      if (result) setData(result);
      setLoading(false);
    }
    load();
  }, [fetchData]);

  // Trigger generation if prototype doesn't exist yet
  useEffect(() => {
    if (!data || generationTriggered) return;
    if (data.prototype_url || data.status !== "new") return;

    setGenerationTriggered(true);
    setGenerating(true);
    pollStartRef.current = Date.now();

    // Fire generation request — track response for errors
    fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ leadId: data.id }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const json = await res.json().catch(() => null);
          const msg = json?.error?.message || `Generation failed (${res.status})`;
          setGenerationError(msg);
          setGenerating(false);
          if (pollRef.current) clearInterval(pollRef.current);
          if (buildStepRef.current) clearInterval(buildStepRef.current);
        }
      })
      .catch(() => {
        setGenerationError("Network error — could not reach server");
        setGenerating(false);
        if (pollRef.current) clearInterval(pollRef.current);
        if (buildStepRef.current) clearInterval(buildStepRef.current);
      });

    // Start polling for completion
    pollRef.current = setInterval(async () => {
      // Timeout check
      if (Date.now() - pollStartRef.current > MAX_POLL_TIME) {
        setGenerationError("Generation is taking longer than expected. Please refresh the page to check again.");
        setGenerating(false);
        if (pollRef.current) clearInterval(pollRef.current);
        if (buildStepRef.current) clearInterval(buildStepRef.current);
        return;
      }

      const result = await fetchData();
      if (!result) return;

      // Check for failure via status or generation_status
      if (result.generation_status === "failed") {
        setGenerationError("Generation failed. Please try again.");
        setGenerating(false);
        if (pollRef.current) clearInterval(pollRef.current);
        if (buildStepRef.current) clearInterval(buildStepRef.current);
        return;
      }

      // Check for completion
      if (result.prototype_url) {
        setData(result);
        setGenerating(false);
        if (pollRef.current) clearInterval(pollRef.current);
        if (buildStepRef.current) clearInterval(buildStepRef.current);
      }
    }, 4000);

    // Animate build steps
    let step = 0;
    buildStepRef.current = setInterval(() => {
      step = (step + 1) % buildSteps.length;
      setCurrentBuildStep(step);
    }, 5000);

    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
      if (buildStepRef.current) clearInterval(buildStepRef.current);
    };
  }, [data, generationTriggered, fetchData]);

  function handleRetry() {
    setGenerationError(null);
    setGenerationTriggered(false);
    setGenerating(false);
    setCurrentBuildStep(0);
    // Re-fetch data to get latest state
    fetchData().then((result) => {
      if (result) setData(result);
    });
  }

  async function handleInterestSubmit() {
    if (!data) return;
    setSendingInterest(true);
    try {
      const res = await fetch(`/api/leads/${data.id}/interest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: interestMessage }),
      });
      if (res.ok) {
        setInterestSent(true);
      }
    } catch {
      // Handle error
    } finally {
      setSendingInterest(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050510]">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <p className="text-zinc-500">Loading preview...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050510]">
        <div className="text-center max-w-md px-4">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Preview Not Found</h1>
          <p className="text-zinc-500">
            This preview link is invalid or has been removed.
          </p>
          <a href="/" className="inline-block mt-6 text-sm text-violet-400 hover:text-violet-300">
            Back to home
          </a>
        </div>
      </div>
    );
  }

  if (data.is_expired) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050510]">
        <div className="text-center max-w-lg px-4">
          <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-amber-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Preview Expired</h1>
          <p className="text-zinc-400 mb-6">
            This prototype preview was available for 7 days and has expired.
            Want to see it again?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/#get-prototype"
              className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
            >
              <Calendar className="w-4 h-4 inline mr-2" />
              Request New Prototype
            </a>
            <a
              href="/"
              className="border border-white/[0.06] text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/[0.04] transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (generationError) {
    return (
      <div className="min-h-screen bg-[#050510] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            Something Went Wrong
          </h1>
          <p className="text-zinc-400 mb-6">{generationError}</p>
          <button
            onClick={handleRetry}
            className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
          <a
            href="/"
            className="block mt-4 text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            Back to home
          </a>
        </div>
      </div>
    );
  }

  // Generating state — show build animation
  if (generating || (!data.prototype_url && data.status === "new")) {
    return (
      <div className="min-h-screen bg-[#050510] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          {/* Animated logo */}
          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center relative">
            <Rocket className="w-10 h-10 text-white" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 animate-ping opacity-20" />
          </div>

          <h1 className="text-2xl font-bold text-white mb-2">
            Building Your Prototype
          </h1>
          <p className="text-zinc-400 mb-10">
            Our AI is crafting a complete website from your idea.
            <br />This usually takes 1-3 minutes.
          </p>

          {/* Build steps */}
          <div className="space-y-4 text-left mb-10">
            {buildSteps.map((s, i) => {
              const StepIcon = s.icon;
              const isActive = i === currentBuildStep;
              const isDone = i < currentBuildStep;

              return (
                <div
                  key={i}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-500 ${
                    isActive
                      ? "bg-violet-500/10 border border-violet-500/20"
                      : isDone
                      ? "bg-white/[0.02] border border-white/[0.04] opacity-60"
                      : "bg-white/[0.01] border border-white/[0.02] opacity-30"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isActive
                        ? "bg-violet-500/20"
                        : isDone
                        ? "bg-emerald-500/10"
                        : "bg-white/[0.04]"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : isActive ? (
                      <Loader2 className="w-4 h-4 text-violet-400 animate-spin" />
                    ) : (
                      <StepIcon className="w-4 h-4 text-zinc-600" />
                    )}
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      isActive
                        ? "text-white"
                        : isDone
                        ? "text-zinc-400"
                        : "text-zinc-600"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-white/[0.04] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full transition-all duration-1000 ease-out"
              style={{
                width: `${((currentBuildStep + 1) / buildSteps.length) * 85}%`,
              }}
            />
          </div>

          <p className="text-xs text-zinc-600 mt-4">
            Don&apos;t close this page — your prototype will appear here
          </p>
        </div>
      </div>
    );
  }

  // Prototype is ready — show it
  const daysLeft = data.days_until_expiration;

  return (
    <div className="min-h-screen bg-[#050510]">
      {/* Top bar */}
      <div className="bg-[#0a0a1a] border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
              <Rocket className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {data.company || data.name}&apos;s Prototype
              </p>
              <p className="text-xs text-zinc-500">AI-generated concept preview</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {daysLeft > 0 && (
              <span className="text-xs text-zinc-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {daysLeft}d left
              </span>
            )}

            {data.prototype_url && (
              <a
                href={data.prototype_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                New tab
              </a>
            )}

            {!interestSent ? (
              <button
                onClick={() => setShowInterest(true)}
                className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1.5"
              >
                <Heart className="w-3.5 h-3.5" />
                I&apos;m Interested
              </button>
            ) : (
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" />
                Interest recorded
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Prototype iframe */}
      {data.prototype_url && (
        <iframe
          src={data.prototype_url}
          className="w-full border-0"
          style={{ height: "calc(100vh - 57px)" }}
          sandbox="allow-scripts allow-same-origin"
          title="Prototype Preview"
        />
      )}

      {/* Interest Modal */}
      {showInterest && !interestSent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          onClick={() => setShowInterest(false)}
        >
          <div
            className="bg-[#0f0f1a] border border-white/[0.06] rounded-2xl p-6 max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>

            <h3 className="text-lg font-bold text-white text-center mb-1">
              Interested in Building This?
            </h3>
            <p className="text-sm text-zinc-400 text-center mb-5">
              Let us know and we&apos;ll reach out to discuss turning this prototype
              into production software.
            </p>

            <textarea
              value={interestMessage}
              onChange={(e) => setInterestMessage(e.target.value)}
              placeholder="Any specific feedback or requirements? (optional)"
              rows={3}
              className="w-full px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-violet-500/50 transition-colors resize-none mb-4"
            />

            <button
              onClick={handleInterestSubmit}
              disabled={sendingInterest}
              className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {sendingInterest ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {sendingInterest ? "Sending..." : "Submit Interest"}
            </button>

            <button
              onClick={() => setShowInterest(false)}
              className="w-full text-sm text-zinc-500 hover:text-zinc-300 mt-3 py-2 transition-colors"
            >
              Maybe later
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
