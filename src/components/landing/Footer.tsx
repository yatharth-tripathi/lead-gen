"use client";

import { Rocket } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-transparent border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative">
                <div className="absolute inset-0 gradient-bg rounded-xl blur-lg opacity-40" />
                <div className="relative w-9 h-9 gradient-bg rounded-xl flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                ProtoLaunch
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
              We help startups and businesses go from idea to production-grade
              product. Our AI concept previews let you see your vision before
              investing a single dollar.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wide">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#get-prototype"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  Free AI Prototype
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  MVP Development
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  Full Product Build
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  Enterprise Solutions
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wide">
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  Case Studies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.04] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} ProtoLaunch. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs">
            <a
              href="#"
              className="text-gray-600 hover:text-white transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-white transition-colors duration-200"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-white transition-colors duration-200"
            >
              NDA Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
