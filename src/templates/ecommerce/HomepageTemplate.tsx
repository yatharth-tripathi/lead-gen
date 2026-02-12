"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Search,
  Heart,
  User,
  Star,
  ArrowRight,
  ChevronRight,
  Truck,
  Shield,
  RotateCcw,
  Headphones,
  Mail,
  Menu,
  X,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const NAV_LINKS = ["New Arrivals", "Women", "Men", "Accessories", "Sale"];

const FEATURED_PRODUCTS = [
  {
    name: "Classic Leather Tote",
    price: "$189.00",
    originalPrice: "$249.00",
    rating: 4.8,
    reviews: 124,
    badge: "Best Seller",
    badgeColor: "bg-emerald-500",
    color: "bg-amber-100",
  },
  {
    name: "Minimalist Watch",
    price: "$295.00",
    originalPrice: null,
    rating: 4.9,
    reviews: 89,
    badge: "New",
    badgeColor: "bg-indigo-500",
    color: "bg-slate-100",
  },
  {
    name: "Silk Blend Scarf",
    price: "$79.00",
    originalPrice: "$120.00",
    rating: 4.7,
    reviews: 56,
    badge: "34% off",
    badgeColor: "bg-rose-500",
    color: "bg-rose-50",
  },
  {
    name: "Canvas Sneakers",
    price: "$145.00",
    originalPrice: null,
    rating: 4.6,
    reviews: 203,
    badge: null,
    badgeColor: "",
    color: "bg-sky-50",
  },
];

const CATEGORIES = [
  { name: "Bags & Accessories", count: 142, color: "bg-amber-50 border-amber-200 hover:border-amber-400" },
  { name: "Watches & Jewelry", count: 89, color: "bg-violet-50 border-violet-200 hover:border-violet-400" },
  { name: "Clothing", count: 315, color: "bg-emerald-50 border-emerald-200 hover:border-emerald-400" },
  { name: "Footwear", count: 176, color: "bg-sky-50 border-sky-200 hover:border-sky-400" },
  { name: "Home & Living", count: 64, color: "bg-rose-50 border-rose-200 hover:border-rose-400" },
  { name: "Sale Items", count: 48, color: "bg-orange-50 border-orange-200 hover:border-orange-400" },
];

const PERKS = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $75" },
  { icon: Shield, title: "Secure Checkout", desc: "256-bit SSL encryption" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: Headphones, title: "24/7 Support", desc: "Dedicated help team" },
];

export default function HomepageTemplate() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [email, setEmail] = useState("");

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
              <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
                <Heart className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
                <User className="h-5 w-5" />
              </button>
              <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center">
                  3
                </span>
              </button>
            </div>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileMenu && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a key={link} href="#" className="block text-sm font-medium text-gray-700 py-2 hover:text-indigo-600">
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-indigo-50/30 to-violet-50/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 mb-4">
              Spring Collection 2026
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Timeless Style,{" "}
              <span className="text-indigo-600">Modern Craft</span>
            </h1>
            <p className="mt-5 text-lg text-gray-600 leading-relaxed max-w-lg">
              Discover our curated collection of premium essentials designed for the modern lifestyle. Ethically made, beautifully crafted.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-gray-800 transition-colors"
              >
                Shop Collection
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
              >
                View Lookbook
              </a>
            </div>
          </div>
        </div>
        {/* Decorative shape */}
        <div className="absolute top-10 right-0 hidden xl:block w-[500px] h-[500px] rounded-full bg-indigo-100/40 -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 right-20 hidden xl:block w-[300px] h-[300px] rounded-full bg-violet-100/40 translate-y-1/3" />
      </section>

      {/* Perks */}
      <section className="border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {PERKS.map((perk) => (
              <div key={perk.title} className="flex items-center gap-3">
                <div className="shrink-0 h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <perk.icon className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{perk.title}</p>
                  <p className="text-xs text-gray-500">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
              <p className="mt-1 text-gray-500">Hand-picked favorites from our latest collection</p>
            </div>
            <a href="#" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              View All <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PRODUCTS.map((product, i) => (
              <div key={i} className="group cursor-pointer">
                <div className={`relative ${product.color} rounded-2xl aspect-square mb-4 overflow-hidden`}>
                  {/* Image placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShoppingBag className="h-16 w-16 text-gray-300" />
                  </div>
                  {product.badge && (
                    <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-semibold px-2.5 py-1 rounded-lg`}>
                      {product.badge}
                    </span>
                  )}
                  <button className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
                    <Heart className="h-4 w-4 text-gray-700" />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-full rounded-xl bg-gray-900 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">
                      Quick Add
                    </button>
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {product.name}
                </h3>
                <div className="mt-1 flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-sm text-gray-600">{product.rating}</span>
                  <span className="text-sm text-gray-400">({product.reviews})</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              View All Products <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
            <p className="mt-1 text-gray-500">Browse our most popular departments</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.name}
                href="#"
                className={`rounded-xl border-2 ${cat.color} p-6 text-center transition-all hover:shadow-md`}
              >
                <h3 className="text-sm font-semibold text-gray-900">{cat.name}</h3>
                <p className="mt-1 text-xs text-gray-500">{cat.count} items</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 sm:p-12 text-center text-white">
            <Mail className="h-10 w-10 mx-auto mb-4 text-indigo-200" />
            <h2 className="text-2xl sm:text-3xl font-bold">Stay in the Loop</h2>
            <p className="mt-2 text-indigo-200 max-w-md mx-auto">
              Subscribe for exclusive access to new arrivals, promotions, and style tips.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 px-4 py-3 text-sm text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <button className="w-full sm:w-auto whitespace-nowrap rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="mt-3 text-xs text-indigo-300">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">New Arrivals</a></li>
                <li><a href="#" className="hover:text-gray-900">Best Sellers</a></li>
                <li><a href="#" className="hover:text-gray-900">Sale</a></li>
                <li><a href="#" className="hover:text-gray-900">Gift Cards</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
                <li><a href="#" className="hover:text-gray-900">Shipping</a></li>
                <li><a href="#" className="hover:text-gray-900">Returns</a></li>
                <li><a href="#" className="hover:text-gray-900">Size Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">About Us</a></li>
                <li><a href="#" className="hover:text-gray-900">Sustainability</a></li>
                <li><a href="#" className="hover:text-gray-900">Careers</a></li>
                <li><a href="#" className="hover:text-gray-900">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gray-900">Terms of Service</a></li>
                <li><a href="#" className="hover:text-gray-900">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
            &copy; 2026 LUXE. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
