"use client";

import React, { useState } from "react";
import {
  Search,
  Star,
  Heart,
  MapPin,
  ChevronRight,
  Share2,
  Flag,
  Shield,
  Clock,
  MessageCircle,
  Calendar,
  Check,
  ExternalLink,
  ShoppingBag,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const GALLERY_IMAGES = [1, 2, 3, 4, 5];

const SELLER = {
  name: "HomeWorks Pro",
  avatar: "HP",
  color: "bg-indigo-500",
  rating: 4.9,
  reviews: 87,
  responseTime: "< 1 hour",
  memberSince: "Mar 2023",
  completedJobs: 214,
  verified: true,
};

const SIMILAR_LISTINGS = [
  { title: "Bathroom Remodel — Full Gut", price: "$12,800", rating: 4.7, reviews: 42, seller: "BuildRight Co.", color: "bg-emerald-50" },
  { title: "Interior Painting — 3 Rooms", price: "$1,200", rating: 4.9, reviews: 118, seller: "Fresh Coat Pros", color: "bg-amber-50" },
  { title: "Custom Deck Installation", price: "$6,500", rating: 4.6, reviews: 31, seller: "Outdoor Living TX", color: "bg-sky-50" },
  { title: "Smart Home Wiring Package", price: "$3,200", rating: 4.8, reviews: 56, seller: "TechHome Install", color: "bg-violet-50" },
];

export default function ListingTemplate() {
  const [activeImage, setActiveImage] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <PrototypeBanner />
      <PrototypeWatermark />

      {/* Header */}
      <header className="sticky top-[40px] z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <a href="#" className="text-xl font-bold text-gray-900 shrink-0">
              Market<span className="text-indigo-600">Hub</span>
            </a>
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search listings..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <a href="#" className="hover:text-gray-900">Home</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <a href="#" className="hover:text-gray-900">Home Services</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <a href="#" className="hover:text-gray-900">Kitchen</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gray-900 font-medium">Professional Kitchen Renovation</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="rounded-xl overflow-hidden">
              <div className="aspect-[16/9] bg-sky-50 flex items-center justify-center">
                <div className="text-center">
                  <ShoppingBag className="h-20 w-20 text-gray-300 mx-auto" />
                  <p className="mt-2 text-sm text-gray-400">Listing Image {activeImage + 1}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-2">
                {GALLERY_IMAGES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`flex-1 aspect-[4/3] rounded-lg bg-sky-50 flex items-center justify-center transition-all ${
                      activeImage === i
                        ? "ring-2 ring-indigo-600 ring-offset-1"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <ShoppingBag className="h-6 w-6 text-gray-300" />
                  </button>
                ))}
              </div>
            </div>

            {/* Title + Meta */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  <Star className="h-3 w-3 fill-amber-500 text-amber-500 mr-1" />
                  Top Rated
                </span>
                <span className="text-sm text-gray-500">Listed 3 days ago</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Professional Kitchen Renovation
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Austin, TX
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  4.9 (87 reviews)
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  2-4 weeks completion
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="rounded-xl bg-white border border-gray-200 p-5 shadow-sm">
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-gray-500">Starting at</span>
                <span className="text-3xl font-bold text-gray-900">$8,500</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">Final price depends on scope and materials selected</p>
            </div>

            {/* Description */}
            <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Description</h2>
              <div className="prose prose-sm text-gray-600 space-y-3">
                <p>
                  Transform your kitchen into a modern culinary haven with our comprehensive renovation service.
                  We handle everything from initial design consultation to final installation, ensuring a seamless
                  experience from start to finish.
                </p>
                <p className="font-semibold text-gray-800">What&apos;s Included:</p>
                <ul className="space-y-2">
                  {[
                    "Custom cabinet design and installation",
                    "Countertop selection and fitting (granite, quartz, or marble)",
                    "Backsplash tile design and installation",
                    "Plumbing fixture upgrades",
                    "Under-cabinet and pendant lighting",
                    "Flooring (hardwood, tile, or luxury vinyl)",
                    "Appliance installation coordination",
                    "Full cleanup and final walkthrough",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  All work is performed by licensed contractors with full insurance coverage. We provide a
                  2-year workmanship warranty on all installations.
                </p>
              </div>
            </div>

            {/* Actions row */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setWishlisted(!wishlisted)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                  wishlisted
                    ? "border-rose-300 bg-rose-50 text-rose-600"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-rose-500" : ""}`} />
                {wishlisted ? "Saved" : "Save"}
              </button>
              <button className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <Share2 className="h-4 w-4" />
                Share
              </button>
              <button className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <Flag className="h-4 w-4" />
                Report
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Seller Card */}
            <div className="sticky top-[120px] space-y-4">
              <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`${SELLER.color} h-12 w-12 rounded-full flex items-center justify-center text-sm font-bold text-white`}>
                    {SELLER.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-gray-900">{SELLER.name}</p>
                      {SELLER.verified && (
                        <Shield className="h-4 w-4 text-indigo-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {SELLER.rating} ({SELLER.reviews} reviews)
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
                  <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-gray-500">Response time</p>
                    <p className="font-semibold text-gray-900">{SELLER.responseTime}</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-gray-500">Completed</p>
                    <p className="font-semibold text-gray-900">{SELLER.completedJobs} jobs</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3 col-span-2">
                    <p className="text-gray-500">Member since</p>
                    <p className="font-semibold text-gray-900">{SELLER.memberSince}</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-indigo-700 transition-colors">
                    <MessageCircle className="h-4 w-4" />
                    Contact Seller
                  </button>
                  <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-gray-800 transition-colors">
                    <Calendar className="h-4 w-4" />
                    Book Consultation
                  </button>
                  <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                    <ExternalLink className="h-4 w-4" />
                    View Seller Profile
                  </button>
                </div>
              </div>

              {/* Safety tips */}
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-start gap-2">
                  <Shield className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-800">Safety Tips</p>
                    <ul className="mt-1 text-xs text-amber-700 space-y-1">
                      <li>- Meet in a safe, public location</li>
                      <li>- Don&apos;t share personal financial info</li>
                      <li>- Use MarketHub&apos;s secure payment system</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Listings */}
        <div className="mt-12 border-t border-gray-200 pt-10">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Similar Listings</h2>
              <p className="text-sm text-gray-500">Other services you might be interested in</p>
            </div>
            <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View All <ChevronRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SIMILAR_LISTINGS.map((item, i) => (
              <div key={i} className="group rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                <div className={`${item.color} aspect-[4/3] flex items-center justify-center`}>
                  <ShoppingBag className="h-10 w-10 text-gray-300" />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">{item.seller}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-base font-bold text-gray-900">{item.price}</span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {item.rating} ({item.reviews})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
