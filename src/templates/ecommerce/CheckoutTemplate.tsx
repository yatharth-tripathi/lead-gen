"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Lock,
  ChevronRight,
  CreditCard,
  Truck,
  Check,
  ShieldCheck,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import PrototypeBanner from "../shared/PrototypeBanner";
import PrototypeWatermark from "../shared/PrototypeWatermark";

const ORDER_ITEMS = [
  { name: "Merino Wool Crew Neck", variant: "Midnight / M", price: 165.0, quantity: 1 },
  { name: "Classic Leather Tote", variant: "Tan / One Size", price: 189.0, quantity: 1 },
  { name: "Silk Blend Scarf", variant: "Blush / One Size", price: 79.0, quantity: 2 },
];

const STEPS = [
  { label: "Information", step: 1 },
  { label: "Shipping", step: 2 },
  { label: "Payment", step: 3 },
];

export default function CheckoutTemplate() {
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState("standard");

  const subtotal = ORDER_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = shippingMethod === "express" ? 14.95 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  return (
    <div className="min-h-screen bg-gray-50">
      <PrototypeBanner />
      <PrototypeWatermark />

      {/* Checkout Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <a href="#" className="text-xl font-bold text-gray-900 tracking-tight">
              LUXE<span className="text-indigo-600">.</span>
            </a>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Lock className="h-4 w-4" />
              Secure Checkout
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.step}>
              <button
                onClick={() => setCurrentStep(s.step)}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  currentStep >= s.step ? "text-indigo-600" : "text-gray-400"
                }`}
              >
                <span
                  className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    currentStep > s.step
                      ? "bg-indigo-600 text-white"
                      : currentStep === s.step
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {currentStep > s.step ? <Check className="h-3.5 w-3.5" /> : s.step}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <ChevronRight className="h-4 w-4 text-gray-300 mx-2" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form Area */}
          <div className="lg:col-span-3">
            {/* Step 1: Contact + Shipping Address */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Contact Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                      <input
                        type="email"
                        defaultValue="jane@example.com"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                      />
                    </div>
                    <label className="flex items-center gap-2 text-sm text-gray-600">
                      <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                      Email me with news and offers
                    </label>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Shipping Address</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">First name</label>
                        <input type="text" defaultValue="Jane" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Last name</label>
                        <input type="text" defaultValue="Doe" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
                      <input type="text" defaultValue="742 Evergreen Terrace" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Apartment, suite, etc. (optional)</label>
                      <input type="text" placeholder="Apt 4B" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                        <input type="text" defaultValue="Springfield" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                      </div>
                      <div className="relative">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
                        <select defaultValue="IL" className="w-full appearance-none rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100">
                          <option value="IL">Illinois</option>
                          <option value="CA">California</option>
                          <option value="NY">New York</option>
                          <option value="TX">Texas</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-[38px] h-4 w-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">ZIP code</label>
                        <input type="text" defaultValue="62704" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                        <input type="tel" defaultValue="(555) 123-4567" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <a href="#" className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700">
                    <ArrowLeft className="h-4 w-4" />
                    Return to cart
                  </a>
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-gray-800 transition-colors"
                  >
                    Continue to Shipping
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Shipping Method */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
                    <span>jane@example.com</span>
                    <span>&middot;</span>
                    <span>742 Evergreen Terrace, Springfield, IL 62704</span>
                    <button className="ml-auto text-indigo-600 font-medium hover:text-indigo-700" onClick={() => setCurrentStep(1)}>
                      Edit
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Shipping Method</h2>
                  <div className="space-y-3">
                    <label
                      className={`flex items-center gap-4 rounded-xl border-2 p-4 cursor-pointer transition-all ${
                        shippingMethod === "standard"
                          ? "border-indigo-600 bg-indigo-50/50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="shipping"
                        value="standard"
                        checked={shippingMethod === "standard"}
                        onChange={(e) => setShippingMethod(e.target.value)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                      />
                      <Truck className="h-5 w-5 text-gray-400 shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">Standard Shipping</p>
                        <p className="text-sm text-gray-500">5-7 business days</p>
                      </div>
                      <span className="text-sm font-bold text-emerald-600">Free</span>
                    </label>

                    <label
                      className={`flex items-center gap-4 rounded-xl border-2 p-4 cursor-pointer transition-all ${
                        shippingMethod === "express"
                          ? "border-indigo-600 bg-indigo-50/50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="shipping"
                        value="express"
                        checked={shippingMethod === "express"}
                        onChange={(e) => setShippingMethod(e.target.value)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                      />
                      <Truck className="h-5 w-5 text-gray-400 shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">Express Shipping</p>
                        <p className="text-sm text-gray-500">2-3 business days</p>
                      </div>
                      <span className="text-sm font-bold text-gray-900">$14.95</span>
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button onClick={() => setCurrentStep(1)} className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700">
                    <ArrowLeft className="h-4 w-4" />
                    Return to information
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-gray-800 transition-colors"
                  >
                    Continue to Payment
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex justify-between">
                      <span>Contact: jane@example.com</span>
                      <button className="text-indigo-600 font-medium hover:text-indigo-700" onClick={() => setCurrentStep(1)}>Edit</button>
                    </div>
                    <div className="flex justify-between">
                      <span>Ship to: 742 Evergreen Terrace, Springfield, IL 62704</span>
                      <button className="text-indigo-600 font-medium hover:text-indigo-700" onClick={() => setCurrentStep(1)}>Edit</button>
                    </div>
                    <div className="flex justify-between">
                      <span>Method: {shippingMethod === "express" ? "Express ($14.95)" : "Standard (Free)"}</span>
                      <button className="text-indigo-600 font-medium hover:text-indigo-700" onClick={() => setCurrentStep(2)}>Edit</button>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Payment</h2>
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 mb-5">
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-indigo-600" />
                      <span className="text-sm font-medium text-indigo-900">Credit Card</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Card number</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                          {["VISA", "MC"].map((c) => (
                            <div key={c} className="h-5 w-8 rounded bg-gray-100 flex items-center justify-center text-[7px] font-bold text-gray-400">
                              {c}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Name on card</label>
                      <input type="text" defaultValue="Jane Doe" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiration date</label>
                        <input type="text" placeholder="MM / YY" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Security code</label>
                        <input type="text" placeholder="CVV" className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Billing Address</h2>
                  <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                    Same as shipping address
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <button onClick={() => setCurrentStep(2)} className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700">
                    <ArrowLeft className="h-4 w-4" />
                    Return to shipping
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-indigo-700 transition-colors">
                    <Lock className="h-4 w-4" />
                    Place Order &mdash; ${total.toFixed(2)}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-1 text-xs text-gray-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Your payment information is encrypted and secure
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-2">
            <div className="sticky top-[120px] rounded-xl bg-white border border-gray-200 shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-5">Order Summary</h2>

              <div className="space-y-4 mb-5">
                {ORDER_ITEMS.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="relative">
                      <div className="h-14 w-14 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                        <ShoppingBag className="h-6 w-6 text-gray-300" />
                      </div>
                      {item.quantity > 1 && (
                        <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-gray-500 text-[10px] font-bold text-white flex items-center justify-center">
                          {item.quantity}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.variant}</p>
                    </div>
                    <span className="text-sm font-medium text-gray-900 shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-gray-900">
                    {shippingCost === 0 ? <span className="text-emerald-600">Free</span> : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="text-base font-semibold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
