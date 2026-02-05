"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Headphones,
  Wallet,
  Target,
  Eye,
  Users,
  Clock,
  Building2,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO */}
      <section className="relative bg-black text-white">
        <div className="absolute inset-0 bg-[url('/images/about-hero.jpg')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative container mx-auto px-6 py-32 text-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold"
          >
            About{" "}
            <span className="text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]">
              TravelCorp
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 max-w-2xl mx-auto text-lg text-white/85"
          >
            A corporate travel agency built for professionals, executives
            and modern businesses who demand precision, comfort and trust.
          </motion.p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900">
                Who <span className="text-yellow-500">We Are</span>
              </h2>

              <p className="mt-6 text-gray-700 leading-relaxed">
                TravelCorp is a professional corporate travel management company
                delivering end-to-end travel solutions worldwide.
              </p>

              <p className="mt-4 text-gray-700 leading-relaxed">
                We reduce complexity, save time, and deliver premium
                travel experiences — without stress.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="
                relative group rounded-2xl
              "
            >
              {/* GOLD GLOW */}
              <div className="
                absolute -inset-[2px]
                rounded-2xl
                opacity-0 group-hover:opacity-100
                transition duration-300
                blur-xl
                bg-gradient-to-r
                from-yellow-400/40
                via-orange-400/40
                to-yellow-300/40
              " />

              <div className="
                relative bg-white rounded-2xl p-10
                border border-gray-200
                shadow-md
                group-hover:shadow-[0_25px_70px_rgba(250,204,21,0.35)]
                transition-all duration-300
              ">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-xl font-semibold text-gray-900">
                    Our Mission
                  </h3>
                </div>
                <p className="mt-4 text-gray-600">
                  Empower businesses with reliable, efficient and premium
                  travel solutions.
                </p>

                <div className="flex items-center gap-3 mt-8">
                  <Eye className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-xl font-semibold text-gray-900">
                    Our Vision
                  </h3>
                </div>
                <p className="mt-4 text-gray-600">
                  To become a trusted global partner for corporate
                  and luxury travel.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* WHY TRUST US */}
      <section className="bg-slate-100 py-28">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900"
          >
            Why Businesses{" "}
            <span className="text-yellow-500">Trust Us</span>
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.15 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {[
              {
                icon: <Briefcase />,
                title: "Corporate Expertise",
                text: "Deep understanding of business travel requirements.",
              },
              {
                icon: <Headphones />,
                title: "24/7 Dedicated Support",
                text: "Always available before, during and after your trip.",
              },
              {
                icon: <Wallet />,
                title: "Cost-Effective Planning",
                text: "Optimized routes and transparent pricing.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="relative group rounded-2xl cursor-pointer"
              >
                <div className="
                  absolute -inset-[2px]
                  rounded-2xl opacity-0
                  group-hover:opacity-100
                  blur-xl transition
                  bg-gradient-to-r
                  from-yellow-400/40 via-orange-400/40 to-yellow-300/40
                " />

                <div className="
                  relative bg-white p-8 rounded-2xl
                  border border-gray-200
                  shadow-md
                  group-hover:shadow-[0_20px_60px_rgba(250,204,21,0.35)]
                  transition-all
                ">
                  <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600 mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-gray-600 text-sm">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-neutral-900 text-white py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
          className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
        >
          {[
            { icon: <Clock />, value: "10+", label: "Years Experience" },
            { icon: <Building2 />, value: "500+", label: "Corporate Clients" },
            { icon: <Users />, value: "24/7", label: "Travel Support" },
          ].map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <div className="flex justify-center mb-4 text-yellow-400">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold text-yellow-400">
                {stat.value}
              </h3>
              <p className="mt-2 text-white/70">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

    </main>
  );
}
