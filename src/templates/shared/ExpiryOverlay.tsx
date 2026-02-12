"use client";

import React from "react";
import { Clock, Mail, ArrowRight } from "lucide-react";

interface ExpiryOverlayProps {
  isExpired?: boolean;
  agencyName?: string;
  contactEmail?: string;
  contactUrl?: string;
}

export default function ExpiryOverlay({
  isExpired = false,
  agencyName = "ProtoLaunch Agency",
  contactEmail = "hello@protolaunch.agency",
  contactUrl = "#",
}: ExpiryOverlayProps) {
  if (!isExpired) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-gray-950/80 backdrop-blur-md">
      <div className="mx-4 max-w-md w-full rounded-2xl bg-white p-8 text-center shadow-2xl">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <Clock className="h-8 w-8 text-red-600" />
        </div>

        <h2 className="mb-2 text-2xl font-bold text-gray-900">
          This Preview Has Expired
        </h2>

        <p className="mb-6 text-gray-600 leading-relaxed">
          The 7-day access window for this concept preview has ended. Contact{" "}
          <span className="font-semibold text-gray-800">{agencyName}</span> to
          request a new link or discuss building this into a production
          application.
        </p>

        <div className="space-y-3">
          <a
            href={contactUrl}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${contactEmail}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Mail className="h-4 w-4" />
            {contactEmail}
          </a>
        </div>

        <p className="mt-6 text-xs text-gray-400">
          Preview links are valid for 7 days from creation.
        </p>
      </div>
    </div>
  );
}
