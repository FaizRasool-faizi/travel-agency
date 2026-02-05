"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Packages", href: "/packages" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-white/10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link
          href="/"
          className="
            text-2xl font-extrabold
            text-yellow-400 tracking-wide
            hover:drop-shadow-[0_0_12px_rgba(250,204,21,0.9)]
            transition-all
          "
        >
          Travel <span className="text-white">Corp</span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="
                text-sm font-medium
                text-white/80
                hover:text-yellow-400
                hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.7)]
                transition-all
              "
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/booking"
            className="
              px-5 py-2 rounded-lg
              font-semibold text-black
              bg-yellow-400 hover:bg-yellow-300
              transition-all
              hover:shadow-[0_0_25px_rgba(250,204,21,0.9)]
            "
          >
            Book Now
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-yellow-400"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black border-t border-white/10 px-6 py-6 space-y-6">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="
                block text-white/80
                text-lg font-medium
                hover:text-yellow-400
                transition
              "
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/booking"
            onClick={() => setOpen(false)}
            className="
              block text-center
              py-3 rounded-lg
              font-semibold text-black
              bg-yellow-400 hover:bg-yellow-300
              transition-all
              hover:shadow-[0_0_25px_rgba(250,204,21,0.9)]
            "
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}
