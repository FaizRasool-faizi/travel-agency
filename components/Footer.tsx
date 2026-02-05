"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-black text-gray-300">

      {/* ✨ GOLDEN AMBIENT GLOW */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] bg-yellow-400/20 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-400/20 rounded-full blur-3xl" />

      {/* CONTENT */}
      <div className="relative container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-extrabold text-yellow-400 tracking-wide
            drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]">
            TravelCorp
          </h3>

          <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-sm">
            Corporate and luxury travel solutions crafted for executives,
            enterprises, and discerning global travelers.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="font-semibold text-white mb-4">
            Quick Links
          </h4>

          <ul className="space-y-3 text-sm">
            {["Home", "About", "Packages", "Services", "Contact"].map(
              (item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                    className="
                      text-gray-400
                      hover:text-yellow-400
                      hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.7)]
                      transition-all duration-300
                    "
                  >
                    {item}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold text-white mb-4">
            Contact
          </h4>

          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-yellow-400" />
              info@travelcorp.com
            </li>

            <li className="flex items-center gap-3">
              <Phone size={16} className="text-yellow-400" />
              +92 300 1234567
            </li>

            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-yellow-400" />
              Global Offices Worldwide
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span className="text-yellow-400 font-medium">
          TravelCorp
        </span>
        . All rights reserved.
      </div>
    </footer>
  );
}
