import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const handleScrollToSection = (e, sectionId) => {
    e.preventDefault();

    const element = document.getElementById(sectionId);

    if (element) {
      const offset = 80;

      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, #ffffff 1px, transparent 1px),
              linear-gradient(to bottom, #ffffff 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Gold Glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#c9a84c]/10 blur-[140px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#e6d38e]/10 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          {/* LEFT SIDE */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight text-[#fbfbfb]"
            >
              Building
              <br />
              <span className="gold-text-gradient">Future-Ready</span>
              <br />
              Digital Products
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-[#fbfbfb]/70"
            >
              Yashas Tech delivers modern websites, scalable applications, and
              innovative digital experiences that help businesses accelerate
              growth and stand out in a competitive market.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 mt-10"
            >
              <a
                href="#about"
                onClick={(e) => handleScrollToSection(e, "about")}
                className="group relative overflow-hidden px-8 py-4 rounded-xl bg-gradient-to-r from-[#c9a84c] to-[#e6d38e] text-[#051650] font-bold flex items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(201,168,76,0.35)]"
              >
                Explore Services
                <ArrowRight
                  size={18}
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollToSection(e, "contact")}
                className="px-8 py-4 rounded-xl border border-[#fbfbfb]/10 bg-white/[0.03] backdrop-blur-md text-[#fbfbfb] font-bold hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-1"
              >
                Get in Touch
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[500px]">
              {/* Main Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#c9a84c]/20 to-[#e6d38e]/20 blur-3xl rounded-full" />

              {/* Floating Card */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative rounded-[32px] p-3 backdrop-blur-xl border border-[#c9a84c]/15 bg-white/[0.03] shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
              >
                <div className="relative overflow-hidden rounded-[24px]">
                  <img
                    src="/hero-tech.jpeg"
                    alt="Yashas Tech"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051650]/60 via-transparent to-transparent" />
                </div>
              </motion.div>

              {/* Floating Element 1 */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
                className="absolute -top-6 -right-4 px-5 py-4 rounded-2xl backdrop-blur-xl border border-[#c9a84c]/20 bg-[#051650]/60"
              >
                <Terminal size={24} className="text-[#c9a84c]" />
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div
                animate={{
                  y: [0, 12, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute -bottom-6 -left-4 px-5 py-3 rounded-2xl backdrop-blur-xl border border-[#c9a84c]/20 bg-[#051650]/60"
              >
                <span className="text-[#e6d38e] font-semibold">
                  Innovative • Scalable • Secure
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
