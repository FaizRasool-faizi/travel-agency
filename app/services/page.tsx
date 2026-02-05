"use client";

import { motion } from "framer-motion";
import ServiceCard from "@/ui/ServiceCard";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function ServicesPage() {
  return (
    <main className="bg-neutral-900 text-white">

      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="container mx-auto px-6 py-24 text-center">

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-extrabold"
          >
            Our <span className="text-yellow-400">Services</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto text-white/75"
          >
            Enterprise-grade travel solutions designed
            for performance, reliability and comfort.
          </motion.p>

        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="bg-neutral-900">
        <div className="container mx-auto px-6 py-24">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
          >

            <ServiceCard
              icon="briefcase"
              title="Corporate Travel"
              description="Complete corporate travel management solutions for all business needs."
            />

            <ServiceCard
              icon="plane"
              title="Flight Booking"
              description="Book domestic & international flights with best deals available."
            />

            <ServiceCard
              icon="hotel"
              title="Hotel Booking"
              description="Find perfect accommodations worldwide for business or leisure."
            />

            <ServiceCard
              icon="visa"
              title="Visa Assistance"
              description="Complete visa processing support with full documentation."
            />

          </motion.div>

        </div>
      </section>

    </main>
  );
}