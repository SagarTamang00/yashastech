import React from "react";
import { motion } from "framer-motion";
import { Target, Compass, CheckCircle2 } from "lucide-react";

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const services = [
    "Web Development",
    "Mobile Applications",
    "UI/UX Design",
    "Cloud Solutions",
    "Software Consulting",
    "ERP",
    "SaaS",
  ];

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 border-t border-[#fbfbfb]/5 overflow-hidden"
    >
      {" "}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}{" "}
        <div className="max-w-3xl mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-[#c9a84c] mb-4"
          >
            About Us
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-[#fbfbfb] leading-tight"
          >
            Engineering Solutions for Modern Businesses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-[#fbfbfb]/70 leading-relaxed"
          >
            Yashas Tech helps startups and businesses transform ideas into
            powerful digital products. We combine technology, design, and
            strategy to build solutions that are scalable, secure, and easy to
            use.
          </motion.p>
        </div>
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Services */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="glassmorphism rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl font-bold text-[#fbfbfb] mb-8">
                What We Do
              </h3>

              <div className="grid sm:grid-cols-2 gap-5">
                {services.map((service) => (
                  <div key={service} className="flex items-center gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-[#c9a84c] flex-shrink-0"
                    />

                    <span className="text-[#fbfbfb]/85">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mission + Vision */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glassmorphism rounded-3xl p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 border border-[#c9a84c]/20 flex items-center justify-center mb-5">
                <Target className="text-[#c9a84c]" size={24} />
              </div>

              <h3 className="text-xl font-bold text-[#fbfbfb] mb-3">
                Our Mission
              </h3>

              <p className="text-[#fbfbfb]/70 leading-relaxed">
                Deliver reliable digital solutions that create measurable
                business value.
              </p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glassmorphism rounded-3xl p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 border border-[#c9a84c]/20 flex items-center justify-center mb-5">
                <Compass className="text-[#c9a84c]" size={24} />
              </div>

              <h3 className="text-xl font-bold text-[#fbfbfb] mb-3">
                Our Vision
              </h3>

              <p className="text-[#fbfbfb]/70 leading-relaxed">
                Become a trusted technology partner for businesses worldwide.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
