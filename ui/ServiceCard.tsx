"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Plane,
  Hotel,
  FileText,
  Headphones,
  Car,
  Globe,
} from "lucide-react";

const icons = {
  briefcase: Briefcase,
  plane: Plane,
  hotel: Hotel,
  visa: FileText,
  support: Headphones,
  transfer: Car,
  tour: Globe, // ✅ NEW ICON ADDED
};

type IconKey = keyof typeof icons;

type ServiceCardProps = {
  icon: IconKey;
  title: string;
  description: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ServiceCard({
  icon,
  title,
  description,
}: ServiceCardProps) {
  const Icon = icons[icon];
  if (!Icon) return null;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -12 }}
      className="relative group rounded-2xl"
    >
      {/* 🌈 GRADIENT GLOW */}
      <div
        className="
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
          to-pink-500/40
        "
      />

      {/* CARD */}
      <div
        className="
          relative
          bg-neutral-800
          rounded-2xl
          p-8
          border border-white/10
          group-hover:border-yellow-400/40
          shadow-[0_10px_30px_rgba(0,0,0,0.6)]
          group-hover:shadow-[0_30px_80px_rgba(0,0,0,0.9)]
          transition-all duration-300
        "
      >
        {/* ICON */}
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-400 mb-6">
          <Icon size={28} />
        </div>

        {/* TITLE */}
        <h3 className="text-xl font-semibold text-white">
          {title}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-3 text-white/70 text-sm leading-relaxed">
          {description}
        </p>

        {/* CTA */}
        <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-yellow-400 cursor-pointer hover:gap-2 transition-all">
          Learn more
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ✅ USAGE EXAMPLE WITH 4 CARDS:
export function ServicesGrid() {
  const services = [
    {
      icon: "plane" as IconKey,
      title: "Flight Bookings",
      description: "Book domestic & international flights with best prices and flexible options."
    },
    {
      icon: "hotel" as IconKey,
      title: "Hotel Reservations",
      description: "Find perfect accommodations from luxury resorts to budget stays."
    },
    {
      icon: "visa" as IconKey,
      title: "Visa Assistance",
      description: "Complete visa processing support with documentation guidance."
    },
    {
      icon: "tour" as IconKey, 
      title: "Tour Packages",
      description: "Customized tour packages with guided experiences and local insights."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-8">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          icon={service.icon}
          title={service.title}
          description={service.description}
        />
      ))}
    </div>
  );
}