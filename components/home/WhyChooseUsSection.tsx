"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Headset, Briefcase } from "lucide-react";

const reasons = [
  {
    title: "10+ Years of Experience",
    description: "Trusted by corporate clients and executives worldwide.",
    icon: ShieldCheck,
  },
  {
    title: "24/7 Dedicated Support",
    description: "Our travel experts are always available, anytime you need.",
    icon: Headset,
  },
  {
    title: "Best Corporate Deals",
    description: "Premium travel solutions with cost-effective pricing.",
    icon: Briefcase,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative py-28 overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black text-white">
      
      {/* Decorative Golden Glow Blurs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Why Choose <span className="text-yellow-400 drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]">TravelCorp</span>?
          </h2>
          <p className="mt-4 text-gray-300">
            Because your travel deserves precision, reliability, and excellence.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
                className="relative group rounded-2xl cursor-pointer"
              >
                {/* 🌟 GOLDEN HOVER GLOW */}
                <div className="
                  pointer-events-none
                  absolute -inset-[1px]
                  rounded-2xl
                  opacity-0
                  group-hover:opacity-100
                  transition duration-300
                  blur-xl
                  bg-gradient-to-r
                  from-yellow-400/40
                  via-orange-400/40
                  to-yellow-300/40
                "/>

                {/* CARD */}
                <div className="
                  relative
                  bg-white/5
                  backdrop-blur-xl
                  rounded-2xl
                  p-10
                  text-center
                  border border-yellow-400/20
                  shadow-md
                  group-hover:shadow-[0_25px_80px_rgba(255,215,0,0.5)]
                  transition-all duration-300
                ">
                  {/* ICON */}
                  <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-yellow-400/20 text-yellow-400 shadow-lg">
                    <Icon size={28} />
                  </div>

                  {/* TITLE */}
                  <h3 className="mt-6 text-xl font-semibold text-white drop-shadow-[0_0_6px_rgba(255,215,0,0.7)]">
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 text-yellow-100 text-sm leading-relaxed">
                    {item.description}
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
