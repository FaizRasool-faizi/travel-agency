"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-gradient-to-b from-white to-slate-100">

      {/* HERO */}
      <section className="relative bg-black text-white">
        <div className="absolute inset-0 bg-[url('/images/contact-hero.jpg')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative container mx-auto px-6 py-28 text-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold"
          >
            Contact{" "}
            <span className="text-yellow-400">TravelCorp</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 max-w-2xl mx-auto text-lg text-white/85"
          >
            Speak with our travel specialists and let us design
            a seamless corporate or luxury journey for you.
          </motion.p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* FORM */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.15 }}
            className="bg-white rounded-2xl p-10 shadow-xl border border-gray-200"
          >
            <motion.h2
              variants={fadeUp}
              className="text-2xl font-bold text-gray-900"
            >
              Send Us a Message
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-3 text-gray-600"
            >
              Our team will get back to you within 24 hours.
            </motion.p>

            <motion.form
              variants={fadeUp}
              className="mt-10 space-y-6"
            >
              <input
                type="text"
                placeholder="Full Name"
                className="
                  w-full px-5 py-3 rounded-lg
                  border border-gray-300
                  text-gray-900
                  placeholder:text-gray-400
                  focus:outline-none
                  focus:ring-2 focus:ring-yellow-400
                "
              />

              <input
                type="email"
                placeholder="Email Address"
                className="
                  w-full px-5 py-3 rounded-lg
                  border border-gray-300
                  text-gray-900
                  placeholder:text-gray-400
                  focus:outline-none
                  focus:ring-2 focus:ring-yellow-400
                "
              />

              <input
                type="text"
                placeholder="Subject"
                className="
                  w-full px-5 py-3 rounded-lg
                  border border-gray-300
                  text-gray-900
                  placeholder:text-gray-400
                  focus:outline-none
                  focus:ring-2 focus:ring-yellow-400
                "
              />

              <textarea
                rows={5}
                placeholder="Tell us about your travel requirements..."
                className="
                  w-full px-5 py-3 rounded-lg
                  border border-gray-300
                  text-gray-900
                  placeholder:text-gray-400
                  resize-none
                  focus:outline-none
                  focus:ring-2 focus:ring-yellow-400
                "
              />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="
                  w-full py-4 rounded-full
                  font-semibold text-black
                  bg-gradient-to-r
                  from-yellow-400 via-orange-400 to-yellow-300
                  shadow-lg
                  hover:shadow-[0_20px_60px_rgba(250,204,21,0.6)]
                  transition-all
                "
              >
                Send Message
              </motion.button>
            </motion.form>
          </motion.div>

          {/* INFO CARDS */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
            className="space-y-8"
          >
            {[
              { icon: <Mail />, title: "Email Us", text: "info@travelcorp.com" },
              { icon: <Phone />, title: "Call Us", text: "+92 300 1234567" },
              {
                icon: <MapPin />,
                title: "Office Address",
                text: "Corporate Travel Plaza, Lahore, Pakistan",
              },
              {
                icon: <Clock />,
                title: "Working Hours",
                text: "24/7 Corporate Travel Support",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="relative group rounded-xl cursor-pointer"
              >
                {/* GOLDEN GLOW */}
                <div
                  className="
                    pointer-events-none
                    absolute -inset-[2px]
                    rounded-xl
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

                <div
                  className="
                    relative flex gap-5 items-start
                    bg-white p-6 rounded-xl
                    border border-gray-200
                    shadow-sm
                    group-hover:shadow-[0_20px_60px_rgba(250,204,21,0.35)]
                    transition-all duration-300
                  "
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>
    </main>
  );
}
