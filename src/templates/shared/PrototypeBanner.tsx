"use client";

import React from "react";
import { FlaskConical, ExternalLink } from "lucide-react";

interface PrototypeBannerProps {
  agencyName?: string;
  learnMoreUrl?: string;
}

export default function PrototypeBanner({
  agencyName = "ProtoLaunch Agency",
  learnMoreUrl = "#",
}: PrototypeBannerProps) {
  return (
    <div className="sticky top-0 z-[100] w-full bg-amber-400 text-amber-950 px-4 py-2 flex items-center justify-between text-sm font-medium shadow-md">
      <div className="flex items-center gap-2">
        <FlaskConical className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">
          AI-Generated Concept Preview &mdash; Not Production Code
        </span>
        <span className="sm:hidden">Concept Preview</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-semibold hidden md:inline">{agencyName}</span>
        <a
          href={learnMoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-amber-950 text-amber-100 px-3 py-0.5 text-xs font-semibold hover:bg-amber-900 transition-colors"
        >
          Learn More
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
