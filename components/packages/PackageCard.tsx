"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type PackageCardProps = {
  title: string;
  location: string;
  duration: string;
  price: string;
  image: string;
};

export default function PackageCard({
  title,
  location,
  duration,
  price,
  image,
}: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.5 }}
      className="relative group rounded-2xl cursor-pointer"
    >
      {/* 🌟 GOLD GLOW */}
      <div
        className="
          pointer-events-none
          absolute -inset-[2px]
          rounded-2xl
          opacity-0
          group-hover:opacity-100
          transition duration-300
          blur-xl
          bg-gradient-to-r
          from-yellow-400/40
          via-orange-400/40
          to-yellow-300/40
        "
      />

      {/* CARD */}
      <div className="relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md group-hover:shadow-[0_25px_70px_rgba(250,204,21,0.35)] transition-all duration-300">

        {/* IMAGE */}
        <div className="relative h-56 overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.6 }}
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/30" />

          {/* LOCATION BADGE */}
          <div className="absolute top-4 left-4 px-4 py-1 rounded-full bg-black/60 text-white text-xs tracking-wide">
            {location}
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-7">
          <h3 className="text-xl font-semibold text-gray-900">
            {title}
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            Duration: {duration}
          </p>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-xl font-bold text-yellow-500">
              {price}
            </span>

            <Link
              href="/booking"
              className="group/link inline-flex items-center gap-1 text-sm font-medium text-gray-900 hover:text-yellow-500 transition"
            >
              Book Now
              <span className="transition-transform group-hover/link:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
