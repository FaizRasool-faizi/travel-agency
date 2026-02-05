"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import Button from "@/ui/Button";

const slides = [
  {
    image: "/images/hero-travel-1.jpg",
    title: "Corporate & Luxury Travel Solutions",
    subtitle:
      "Professional, reliable and customized travel services for businesses and individuals worldwide.",
  },
  {
    image: "/images/hero-travel-2.jpg",
    title: "Premium Experiences, Seamless Journeys",
    subtitle:
      "From executive travel to luxury vacations — we handle everything with precision and care.",
  },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden">

      {/* BACKGROUND SLIDER */}
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[index].image}
            alt="Luxury Travel"
            fill
            priority
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />

      {/* CONTENT */}
      <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            {slides[index].title}
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            {slides[index].subtitle}
          </p>

          <div className="mt-10 flex gap-4 flex-wrap">
            <Link href="/packages">
              <Button text="View Packages" />
            </Link>
            <Link href="/contact">
              <Button text="Contact Us" variant="secondary" />
            </Link>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
