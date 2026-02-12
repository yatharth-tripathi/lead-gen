"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Search,
  Heart,
  User,
  Star,
  ChevronRight,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  Shield,
  Share2,
  Check,
  Menu,
  X,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const NAV_LINKS = ["New Arrivals", "Women", "Men", "Accessories", "Sale"];

const SIZES = ["XS", "S", "M", "L", "XL"];
const COLORS = [
  { name: "Midnight", hex: "#1e293b" },
  { name: "Ivory", hex: "#faf7f2" },
  { name: "Sage", hex: "#6b8f71" },
  { name: "Dusty Rose", hex: "#c9a0a0" },
];

const GALLERY_THUMBS = [1, 2, 3, 4];

const REVIEWS = [
  {
    name: "Amanda K.",
    rating: 5,
    date: "Feb 3, 2026",
    title: "Absolutely love it!",
    body: "The quality is exceptional. Fabric feels luxurious and the fit is perfect. I ordered my usual size and it fits like a glove. Already planning to get it in another color.",
    verified: true,
  },
  {
    name: "Rachel M.",
    rating: 4,
    date: "Jan 28, 2026",
    title: "Great quality, runs slightly large",
    body: "Beautiful piece! The material is really high quality. I'd suggest sizing down if you're between sizes. The color is exactly as shown in the photos.",
    verified: true,
  },
  {
    name: "David L.",
    rating: 5,
    date: "Jan 22, 2026",
    title: "Perfect gift",
    body: "Bought this as a gift and it was a hit. The packaging was also lovely. Will definitely be shopping here again for special occasions.",
    verified: false,
  },
];

export default function ProductTemplate() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Midnight");
  const [quantity, setQuantity] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <PrototypeBanner />
      <PrototypeWatermark />

      {/* Navigation */}
      <nav className="sticky top-[40px] z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <button className="lg:hidden p-1" onClick={() => setMobileMenu(!mobileMenu)}>
                {mobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <a href="#" className="text-xl font-bold text-gray-900 tracking-tight">
                LUXE<span className="text-indigo-600">.</span>
              </a>
              <div className="hidden lg:flex items-center gap-6">
                {NAV_LINKS.map((link) => (
                  <a key={link} href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                    {link}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-600 hover:text-gray-900"><Search className="h-5 w-5" /></button>
              <button className="p-2 text-gray-600 hover:text-gray-900 hidden sm:block"><Heart className="h-5 w-5" /></button>
              <button className="p-2 text-gray-600 hover:text-gray-900 hidden sm:block"><User className="h-5 w-5" /></button>
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center">3</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <a href="#" className="hover:text-gray-900">Home</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <a href="#" className="hover:text-gray-900">Women</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <a href="#" className="hover:text-gray-900">Tops</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gray-900 font-medium">Merino Wool Crew Neck</span>
        </nav>
      </div>

      {/* Product Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div className="aspect-[4/5] rounded-2xl bg-gray-100 mb-4 flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto" />
                <p className="mt-2 text-sm text-gray-400">Product Image {activeThumb + 1}</p>
              </div>
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {GALLERY_THUMBS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveThumb(i)}
                  className={`aspect-square rounded-xl bg-gray-100 flex items-center justify-center transition-all ${
                    activeThumb === i
                      ? "ring-2 ring-indigo-600 ring-offset-2"
                      : "hover:ring-2 hover:ring-gray-300 hover:ring-offset-1"
                  }`}
                >
                  <ShoppingBag className="h-8 w-8 text-gray-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:pt-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                In Stock
              </span>
              <span className="text-sm text-gray-500">SKU: LX-WM-2846</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Merino Wool Crew Neck Sweater
            </h1>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`h-4 w-4 ${s <= 4 ? "fill-amber-400 text-amber-400" : "fill-amber-400/30 text-amber-400/30"}`} />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">4.8</span>
              <span className="text-sm text-gray-400">(147 reviews)</span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">$165.00</span>
              <span className="text-lg text-gray-400 line-through">$220.00</span>
              <span className="rounded-lg bg-rose-100 px-2 py-0.5 text-sm font-semibold text-rose-700">25% off</span>
            </div>

            <p className="mt-5 text-gray-600 leading-relaxed">
              Crafted from 100% extra-fine merino wool, this crew neck sweater combines softness with durability.
              The relaxed fit and ribbed trim provide both comfort and a polished silhouette, making it perfect
              for layering or wearing on its own.
            </p>

            {/* Color Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-900">Color: {selectedColor}</span>
              </div>
              <div className="flex gap-3">
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`h-10 w-10 rounded-full border-2 transition-all ${
                      selectedColor === color.name
                        ? "border-indigo-600 ring-2 ring-indigo-200"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-900">Size</span>
                <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Size Guide</a>
              </div>
              <div className="flex gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 w-14 rounded-lg border-2 text-sm font-semibold transition-all ${
                      selectedSize === size
                        ? "border-gray-900 bg-gray-900 text-white"
                        : "border-gray-200 text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-sm font-semibold text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-gray-800 transition-colors">
                <ShoppingBag className="h-4 w-4" />
                Add to Cart &mdash; ${(165 * quantity).toFixed(2)}
              </button>
              <button
                onClick={() => setWishlisted(!wishlisted)}
                className={`p-3.5 rounded-xl border-2 transition-all ${
                  wishlisted ? "border-rose-300 bg-rose-50 text-rose-600" : "border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-rose-500" : ""}`} />
              </button>
            </div>

            <button className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-8 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              <Share2 className="h-4 w-4" />
              Share
            </button>

            {/* Benefits */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck className="h-5 w-5 text-gray-400 shrink-0" />
                <span>Free shipping on orders over $75</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <RotateCcw className="h-5 w-5 text-gray-400 shrink-0" />
                <span>Free 30-day returns</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Shield className="h-5 w-5 text-gray-400 shrink-0" />
                <span>2-year quality guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-16 border-t border-gray-200 pt-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`h-4 w-4 ${s <= 4 ? "fill-amber-400 text-amber-400" : "fill-amber-400/30 text-amber-400/30"}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-600">Based on 147 reviews</span>
              </div>
            </div>
            <button className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors">
              Write a Review
            </button>
          </div>

          <div className="space-y-6">
            {REVIEWS.map((review, i) => (
              <div key={i} className="rounded-xl border border-gray-200 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">{review.name}</span>
                      {review.verified && (
                        <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-700">
                          <Check className="h-3 w-3" />
                          Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`h-3.5 w-3.5 ${s <= review.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-400">{review.date}</span>
                </div>
                <h4 className="mt-3 text-sm font-semibold text-gray-900">{review.title}</h4>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{review.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
