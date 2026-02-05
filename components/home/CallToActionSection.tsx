"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Button from "@/ui/Button";

export default function CallToActionSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-black">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: "url('/images/luxury-travel.jpg')",
        }}
      />

      {/* DARK CINEMATIC OVERLAY */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-[2px]" />

      {/* ✨ GOLDEN AMBIENT GLOWS */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-yellow-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-400/20 rounded-full blur-3xl animate-pulse" />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white"
      >
        {/* AUTHORITY BADGE */}
        <div className="
          inline-block mb-6 px-6 py-2 rounded-full
          bg-yellow-400/10
          border border-yellow-400/30
          text-sm tracking-wide uppercase
          text-yellow-300
          shadow-[0_0_20px_rgba(250,204,21,0.25)]
        ">
          Premium Corporate Travel Experts
        </div>

        {/* HEADLINE */}
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Travel Planning <br />
          <span className="
            text-transparent bg-clip-text
            bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-400
            drop-shadow-[0_0_25px_rgba(250,204,21,0.8)]
          ">
            Reimagined for Leaders
          </span>
        </h2>

        {/* SUBTEXT */}
        <p className="mt-8 text-lg md:text-xl text-white/85 max-w-2xl mx-auto">
          Seamless flights, luxury stays, visa support & corporate travel —
          all managed by professionals you can trust.
        </p>

        {/* CTA BUTTONS */}
        <div className="mt-14 flex flex-col md:flex-row gap-6 justify-center">

          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            <Link href="/booking">
              <Button text="Book Your Trip Now" />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
            <Link href="/contact">
              <button
                className="
                  px-8 py-4 rounded-full
                  font-semibold
                  text-yellow-300
                  border border-yellow-400/40
                  bg-transparent
                  hover:bg-yellow-400
                  hover:text-black
                  hover:shadow-[0_0_30px_rgba(250,204,21,0.8)]
                  transition-all duration-300
                "
              >
                Request Corporate Quote
              </button>
            </Link>
          </motion.div>

        </div>

        {/* TRUST LINE */}
        <p className="mt-12 text-sm text-yellow-100/70 tracking-wide">
          Trusted by executives, corporations & global travelers worldwide
        </p>
      </motion.div>
    </section>
  );
}
