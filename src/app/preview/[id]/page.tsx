"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Clock,
  ExternalLink,
  PlayCircle,
  Calendar,
  FileText,
  AlertTriangle,
  Rocket,
  Lock,
} from "lucide-react";

interface PrototypeData {
  id: string;
  name: string;
  company: string;
  industry: string;
  prototypeUrl: string | null;
  isExpired: boolean;
  expiresAt: string;
  createdAt: string;
}

export default function PreviewPage() {
  const params = useParams();
  const [data, setData] = useState<PrototypeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/prototype/${params.id}`);
        if (res.ok) {
          const json = await res.json();
          // Map snake_case API response to camelCase
          setData({
            id: json.data.id,
            name: json.data.name,
            company: json.data.company,
            industry: json.data.industry,
            prototypeUrl: json.data.prototype_url,
            isExpired: json.data.is_expired,
            expiresAt: json.data.expires_at,
            createdAt: json.data.created_at,
          });
        }
      } catch {
        // Handle error
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <p className="text-gray-500">Loading your concept preview...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Preview Not Found</h1>
          <p className="text-gray-500">
            This concept preview link is invalid or has been removed. Please
            contact us if you believe this is an error.
          </p>
        </div>
      </div>
    );
  }

  if (data.isExpired) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-lg">
          <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Preview Expired</h1>
          <p className="text-gray-500 mb-6">
            This AI concept preview was available for 7 days and has now
            expired. Interested in seeing it again or moving forward with
            production development?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={process.env.NEXT_PUBLIC_CALENDAR_URL || "#"}
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book a Discovery Call
            </a>
            <a
              href="/"
              className="border border-gray-200 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    );
  }

  const expiresAt = new Date(data.expiresAt);
  const daysLeft = Math.max(
    0,
    Math.ceil(
      (expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    )
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Banner */}
      <div className="bg-amber-400 text-amber-900 text-center py-2 px-4 text-sm font-medium">
        AI-Generated Concept Preview — Not Production Code |{" "}
        <span className="font-bold">Expires in {daysLeft} day{daysLeft !== 1 ? "s" : ""}</span>
      </div>

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                  <Rocket className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-500">
                  ProtoLaunch Concept Preview
                </span>
              </div>
              <h1 className="text-2xl font-bold">
                {data.company
                  ? `${data.company} — Concept Preview`
                  : `${data.name}'s Concept Preview`}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Generated on{" "}
                {new Date(data.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>
                Expires{" "}
                {expiresAt.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Walkthrough */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <h2 className="font-semibold flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-blue-600" />
                  Video Walkthrough
                </h2>
              </div>
              <div className="aspect-video bg-gray-900 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <PlayCircle className="w-16 h-16 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">
                    Your personal walkthrough video will appear here
                  </p>
                  <p className="text-xs mt-1 opacity-60">
                    Check your email for the Loom link
                  </p>
                </div>
              </div>
            </div>

            {/* Live Prototype */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-semibold flex items-center gap-2">
                  <ExternalLink className="w-5 h-5 text-blue-600" />
                  Live Prototype
                </h2>
                {data.prototypeUrl && (
                  <a
                    href={data.prototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                  >
                    Open in new tab
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <div className="p-8 text-center">
                {data.prototypeUrl ? (
                  <a
                    href={data.prototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                  >
                    <ExternalLink className="w-5 h-5" />
                    View Live Prototype
                  </a>
                ) : (
                  <div className="py-8">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-gray-600 font-medium">
                      Prototype is being generated
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      You&apos;ll receive an email when it&apos;s ready
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* CTA Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold mb-2">Ready to Build for Real?</h3>
              <p className="text-sm text-gray-500 mb-4">
                Book a free 30-minute discovery call to explore what production
                development looks like.
              </p>
              <a
                href={process.env.NEXT_PUBLIC_CALENDAR_URL || "#"}
                className="block w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-center py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                <Calendar className="w-4 h-4 inline mr-2" />
                Book Discovery Call
              </a>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold mb-3">Included Documents</h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-3 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>AI Concept vs. Production Comparison</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-3 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>Technical Considerations Brief</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-3 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>Production Portfolio</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-amber-800 mb-1">
                    Important Disclaimer
                  </h4>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    This is an AI-generated concept preview, not production
                    software. It uses mock data, has no real backend, and is not
                    suitable for end users. It is designed to visualize your
                    concept and inform the development process.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
