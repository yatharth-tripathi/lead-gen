"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Search,
  Heart,
  User,
  Minus,
  Plus,
  Trash2,
  Tag,
  ArrowRight,
  ShieldCheck,
  Lock,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const NAV_LINKS = ["New Arrivals", "Women", "Men", "Accessories", "Sale"];

interface CartItem {
  id: number;
  name: string;
  variant: string;
  size: string;
  price: number;
  quantity: number;
  color: string;
}

const INITIAL_CART: CartItem[] = [
  { id: 1, name: "Merino Wool Crew Neck", variant: "Midnight", size: "M", price: 165.0, quantity: 1, color: "bg-slate-200" },
  { id: 2, name: "Classic Leather Tote", variant: "Tan", size: "One Size", price: 189.0, quantity: 1, color: "bg-amber-100" },
  { id: 3, name: "Silk Blend Scarf", variant: "Blush", size: "One Size", price: 79.0, quantity: 2, color: "bg-rose-100" },
];

export default function CartTemplate() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal >= 75 ? 0 : 9.95;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shipping + tax;

  return (
    <div className="min-h-screen bg-gray-50">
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
                  <a key={link} href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">{link}</a>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-600 hover:text-gray-900"><Search className="h-5 w-5" /></button>
              <button className="p-2 text-gray-600 hover:text-gray-900 hidden sm:block"><Heart className="h-5 w-5" /></button>
              <button className="p-2 text-gray-600 hover:text-gray-900 hidden sm:block"><User className="h-5 w-5" /></button>
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <a href="#" className="hover:text-gray-900">Home</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gray-900 font-medium">Shopping Cart</span>
        </nav>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          Shopping Cart <span className="text-gray-400 font-normal text-lg">({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900">Your cart is empty</h2>
            <p className="mt-2 text-gray-500">Looks like you haven&apos;t added anything yet.</p>
            <a href="#" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">
              Continue Shopping <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="rounded-xl bg-white border border-gray-200 p-4 sm:p-6 shadow-sm">
                  <div className="flex gap-4 sm:gap-6">
                    {/* Thumbnail */}
                    <div className={`${item.color} h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-xl flex items-center justify-center`}>
                      <ShoppingBag className="h-10 w-10 text-gray-300" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-sm sm:text-base font-semibold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {item.variant} &middot; Size: {item.size}
                          </p>
                        </div>
                        <p className="text-base font-bold text-gray-900 ml-2 shrink-0">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        {/* Quantity */}
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-10 text-center text-sm font-semibold text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <button className="text-sm text-gray-500 hover:text-gray-700 font-medium hidden sm:block">
                            Save for Later
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 mt-2">
                <ChevronRight className="h-4 w-4 rotate-180" />
                Continue Shopping
              </a>
            </div>

            {/* Order Summary */}
            <div>
              <div className="sticky top-[120px] rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Order Summary</h2>

                  {/* Promo Code */}
                  <div className="mb-5">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Promo code"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="w-full rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>
                      <button
                        onClick={() => {
                          if (promoCode.length > 0) setPromoApplied(true);
                        }}
                        className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoApplied && (
                      <p className="mt-2 text-sm text-emerald-600 font-medium flex items-center gap-1">
                        <ShieldCheck className="h-4 w-4" />
                        10% discount applied!
                      </p>
                    )}
                  </div>

                  {/* Totals */}
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-emerald-600">
                        <span>Discount (10%)</span>
                        <span className="font-medium">-${discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className="font-medium text-gray-900">
                        {shipping === 0 ? (
                          <span className="text-emerald-600">Free</span>
                        ) : (
                          `$${shipping.toFixed(2)}`
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Estimated tax</span>
                      <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 flex justify-between">
                      <span className="text-base font-semibold text-gray-900">Total</span>
                      <span className="text-base font-bold text-gray-900">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-3">
                  <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-gray-800 transition-colors">
                    <Lock className="h-4 w-4" />
                    Proceed to Checkout
                  </button>
                  <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Secure checkout
                    </span>
                    <span>&middot;</span>
                    <span>SSL encrypted</span>
                  </div>
                </div>

                {/* Payment icons placeholder */}
                <div className="border-t border-gray-100 px-6 py-4">
                  <p className="text-xs text-gray-400 text-center mb-2">We accept</p>
                  <div className="flex items-center justify-center gap-2">
                    {["VISA", "MC", "AMEX", "PP"].map((card) => (
                      <div key={card} className="h-7 w-12 rounded bg-gray-100 flex items-center justify-center text-[9px] font-bold text-gray-400">
                        {card}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
