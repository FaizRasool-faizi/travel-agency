"use client";

import { motion } from "framer-motion";
import { Briefcase, Plane, Hotel, FileText } from "lucide-react";

const services = [
  {
    title: "Corporate Travel",
    description:
      "End-to-end corporate travel management with precision, comfort, and reliability.",
    icon: Briefcase,
  },
  {
    title: "Flight Booking",
    description:
      "Best routes, flexible fares, and seamless booking for domestic and international flights.",
    icon: Plane,
  },
  {
    title: "Hotel Reservations",
    description:
      "Handpicked hotels and luxury stays tailored to your comfort and budget.",
    icon: Hotel,
  },
  {
    title: "Visa Assistance",
    description:
      "Complete visa consultation and documentation support for hassle-free travel.",
    icon: FileText,
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-6">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our <span className="text-yellow-400">Travel</span> Services
          </h2>

          <p className="mt-4 text-gray-700">
            Premium travel solutions designed for corporate leaders and modern travelers.
          </p>
        </motion.div>

        {/* SERVICES GRID */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="relative group rounded-2xl cursor-pointer" // ✅ cursor pointer added
              >
                {/* 🌟 GOLDEN GLOW (HOVER ONLY) */}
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
                    to-pink-400/40
                  "
                />

                {/* CARD */}
                <div
                  className="
                    relative
                    bg-white
                    rounded-2xl
                    p-8
                    text-center
                    border border-gray-200
                    shadow-sm
                    group-hover:shadow-[0_20px_60px_rgba(250,204,21,0.35)]
                    transition-all duration-300
                  "
                >
                  {/* ICON */}
                  <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-black text-yellow-400">
                    <Icon size={26} />
                  </div>

                  {/* TITLE */}
                  <h3 className="mt-6 text-lg font-semibold text-gray-900">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
