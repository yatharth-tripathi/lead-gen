"use client";

import React, { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Star,
  Heart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  List,
  Map,
  X,
  DollarSign,
  Tag,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const CATEGORIES = [
  "All Categories",
  "Home Services",
  "Electronics",
  "Vehicles",
  "Real Estate",
  "Furniture",
  "Fashion",
  "Sports & Outdoors",
];

const LISTINGS = [
  {
    title: "Professional Kitchen Renovation",
    seller: "HomeWorks Pro",
    price: "$8,500",
    priceType: "Starting at",
    rating: 4.9,
    reviews: 87,
    location: "Austin, TX",
    badge: "Top Rated",
    badgeColor: "bg-amber-500",
    category: "Home Services",
    color: "bg-sky-50",
    featured: true,
  },
  {
    title: "MacBook Pro M4 — Like New",
    seller: "TechResale Hub",
    price: "$1,899",
    priceType: "",
    rating: 4.7,
    reviews: 42,
    location: "San Francisco, CA",
    badge: "Verified",
    badgeColor: "bg-emerald-500",
    category: "Electronics",
    color: "bg-gray-100",
    featured: false,
  },
  {
    title: "2023 Tesla Model 3 — Long Range",
    seller: "AutoVault Direct",
    price: "$32,500",
    priceType: "",
    rating: 4.8,
    reviews: 156,
    location: "Los Angeles, CA",
    badge: "Featured",
    badgeColor: "bg-indigo-500",
    category: "Vehicles",
    color: "bg-indigo-50",
    featured: true,
  },
  {
    title: "Mid-Century Modern Sofa",
    seller: "UrbanNest Living",
    price: "$1,250",
    priceType: "",
    rating: 4.6,
    reviews: 28,
    location: "Portland, OR",
    badge: null,
    badgeColor: "",
    category: "Furniture",
    color: "bg-amber-50",
    featured: false,
  },
  {
    title: "Full-Stack Web Development",
    seller: "DevCraft Studios",
    price: "$120",
    priceType: "per hour",
    rating: 5.0,
    reviews: 203,
    location: "Remote",
    badge: "Top Rated",
    badgeColor: "bg-amber-500",
    category: "Services",
    color: "bg-violet-50",
    featured: false,
  },
  {
    title: "Vintage Leather Messenger Bag",
    seller: "Artisan Collective",
    price: "$185",
    priceType: "",
    rating: 4.5,
    reviews: 64,
    location: "Brooklyn, NY",
    badge: null,
    badgeColor: "",
    category: "Fashion",
    color: "bg-rose-50",
    featured: false,
  },
  {
    title: "Mountain Bike — Carbon Frame",
    seller: "PedalForce",
    price: "$2,100",
    priceType: "",
    rating: 4.8,
    reviews: 33,
    location: "Denver, CO",
    badge: "Verified",
    badgeColor: "bg-emerald-500",
    category: "Sports & Outdoors",
    color: "bg-emerald-50",
    featured: false,
  },
  {
    title: "Cozy Studio Apartment",
    seller: "CityDwell Realty",
    price: "$1,800",
    priceType: "/month",
    rating: 4.4,
    reviews: 19,
    location: "Chicago, IL",
    badge: null,
    badgeColor: "",
    category: "Real Estate",
    color: "bg-orange-50",
    featured: false,
  },
];

export default function BrowseTemplate() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState<[string, string]>(["", ""]);
  const [currentPage] = useState(1);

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
            <div className="flex-1 flex items-center gap-2">
              <div className="relative flex-1 max-w-2xl">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search listings, services, products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                  showFilters
                    ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Filter Sidebar */}
          {showFilters && (
            <div className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-[140px] rounded-xl bg-white border border-gray-200 p-5 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Filters</h3>
                  <button className="text-xs text-indigo-600 font-medium hover:text-indigo-700">
                    Clear all
                  </button>
                </div>

                {/* Category */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Category
                  </h4>
                  <div className="space-y-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left rounded-lg px-3 py-1.5 text-sm transition-colors ${
                          selectedCategory === cat
                            ? "bg-indigo-50 text-indigo-700 font-medium"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Price Range
                  </h4>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([e.target.value, priceRange[1]])}
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none"
                    />
                    <span className="text-gray-400">-</span>
                    <input
                      type="text"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], e.target.value])}
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Location
                  </h4>
                  <input
                    type="text"
                    placeholder="City, state, or zip"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none"
                  />
                  <div className="mt-2 flex items-center gap-2">
                    <select className="flex-1 appearance-none rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 focus:border-indigo-300 focus:outline-none">
                      <option>Any distance</option>
                      <option>5 miles</option>
                      <option>15 miles</option>
                      <option>50 miles</option>
                    </select>
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    Minimum Rating
                  </h4>
                  <div className="flex gap-1">
                    {[4, 3, 2, 1].map((r) => (
                      <button
                        key={r}
                        className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        {r}+ <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      </button>
                    ))}
                  </div>
                </div>

                <button className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors">
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Results header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  {selectedCategory === "All Categories" ? "All Listings" : selectedCategory}
                </h1>
                <p className="text-sm text-gray-500">{LISTINGS.length} results found</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative hidden sm:block">
                  <select className="appearance-none rounded-lg border border-gray-200 bg-white pl-3 pr-8 py-2 text-sm text-gray-700 focus:border-indigo-300 focus:outline-none">
                    <option>Most Relevant</option>
                    <option>Newest First</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Highest Rated</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
                <div className="flex rounded-lg border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 transition-colors ${viewMode === "grid" ? "bg-gray-100 text-gray-900" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 transition-colors ${viewMode === "list" ? "bg-gray-100 text-gray-900" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-xl bg-gray-200 border border-gray-300 h-48 mb-6 flex items-center justify-center overflow-hidden relative">
              <div className="text-center">
                <Map className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500 font-medium">Map View</p>
                <p className="text-xs text-gray-400">Interactive map with listing locations</p>
              </div>
              {/* Fake map dots */}
              <div className="absolute top-8 left-[20%] h-3 w-3 rounded-full bg-indigo-500 shadow-lg animate-pulse" />
              <div className="absolute top-16 left-[45%] h-3 w-3 rounded-full bg-indigo-500 shadow-lg animate-pulse" />
              <div className="absolute top-12 right-[30%] h-3 w-3 rounded-full bg-indigo-500 shadow-lg animate-pulse" />
              <div className="absolute bottom-12 left-[35%] h-3 w-3 rounded-full bg-indigo-500 shadow-lg animate-pulse" />
              <div className="absolute bottom-8 right-[25%] h-3 w-3 rounded-full bg-indigo-500 shadow-lg animate-pulse" />
            </div>

            {/* Listing Grid */}
            <div className={`grid gap-4 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}>
              {LISTINGS.map((listing, i) => (
                <div
                  key={i}
                  className={`group rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer ${
                    viewMode === "list" ? "flex" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`${listing.color} relative ${
                      viewMode === "list" ? "w-48 shrink-0" : "aspect-[4/3]"
                    } flex items-center justify-center`}
                  >
                    <div className="text-center p-4">
                      <div className="h-12 w-12 mx-auto rounded-xl bg-white/60 flex items-center justify-center mb-1">
                        <Search className="h-6 w-6 text-gray-400" />
                      </div>
                    </div>
                    {listing.badge && (
                      <span className={`absolute top-3 left-3 ${listing.badgeColor} text-white text-xs font-semibold px-2.5 py-1 rounded-lg`}>
                        {listing.badge}
                      </span>
                    )}
                    <button className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
                      <Heart className="h-4 w-4 text-gray-600" />
                    </button>
                  </div>

                  {/* Details */}
                  <div className="p-4 flex-1">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-medium text-gray-700">{listing.rating}</span>
                      <span className="text-sm text-gray-400">({listing.reviews})</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                      {listing.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">{listing.seller}</p>
                    <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                      <MapPin className="h-3 w-3" />
                      {listing.location}
                    </div>
                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        {listing.priceType && listing.priceType !== "" && !listing.priceType.startsWith("/") && (
                          <span className="text-xs text-gray-400">{listing.priceType} </span>
                        )}
                        <span className="text-lg font-bold text-gray-900">{listing.price}</span>
                        {listing.priceType?.startsWith("/") && (
                          <span className="text-sm text-gray-400">{listing.priceType}</span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                        {listing.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Showing <span className="font-medium text-gray-700">1-8</span> of{" "}
                <span className="font-medium text-gray-700">243</span> results
              </p>
              <div className="flex items-center gap-1">
                <button className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition-colors" disabled>
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                {[1, 2, 3, "...", 31].map((page, i) => (
                  <button
                    key={i}
                    className={`h-8 w-8 rounded-lg text-sm font-medium transition-colors ${
                      page === currentPage
                        ? "bg-indigo-600 text-white"
                        : page === "..."
                        ? "text-gray-400 cursor-default"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
