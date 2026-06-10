import React from "react";
import { motion } from "framer-motion";

// Custom Brand Icons (removed in modern lucide-react)
const Github = ({ size = 24, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 24, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Twitter = ({ size = 24, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const teamMembers = [
  {
    name: "Sulok Pandey",
    role: "Backend Developer",
    image: "/profile.png",
    // socials: {
    //   linkedin: "https://linkedin.com",
    //   github: "https://github.com",
    //   twitter: "https://twitter.com",
    // },
  },
  {
    name: "Prajay Jung Chand",
    role: "Project Manager, Developer",
    image: "/profile.png",
    // socials: {
    //   linkedin: "https://linkedin.com",
    //   github: "https://github.com",
    //   twitter: "https://twitter.com",
    // },
  },
  {
    name: "Sagar Tamang",
    role: "Frontend Developer",
    image: "/profile.png",
    // socials: {
    //   linkedin: "https://linkedin.com",
    //   github: "https://github.com",
    //   twitter: "https://twitter.com",
    // },
  },
];

export default function Team() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="team"
      className="relative py-24 md:py-32 overflow-hidden z-10 border-t border-[#fbfbfb]/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-20 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs md:text-sm font-bold tracking-widest text-[#c9a84c] uppercase block mb-3"
          >
            Our Talents
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold text-[#fbfbfb] tracking-tight"
          >
            Meet the Builders of Yashas Tech
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base md:text-lg text-[#fbfbfb]/70 font-light mt-4 leading-relaxed"
          >
            A cohesive group of elite engineers, artificial intelligence
            specialists, and product creators committed to designing
            high-caliber digital experiences.
          </motion.p>
        </div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="p-8 rounded-2xl glassmorphism glassmorphism-hover text-center flex flex-col items-center relative overflow-hidden group"
              id={`team-member-${index}`}
            >
              {/* Profile Image with Golden Border Glow */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#c9a84c] to-[#e6d38e] rounded-full scale-105 opacity-0 group-hover:opacity-100 filter blur-sm transition-opacity duration-500" />
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full border-2 border-[#fbfbfb]/15 p-1 relative z-10 bg-[#051650] overflow-hidden group-hover:border-[#c9a84c] transition-colors duration-500">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-full filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="text-xl font-bold text-[#fbfbfb] mb-1 font-display tracking-tight">
                {member.name}
              </h3>
              <p className="text-sm font-semibold text-[#c9a84c] tracking-wider uppercase mb-4">
                {member.role}
              </p>

              {/* Social Links */}
              {/* <div className="flex items-center justify-center space-x-4">
                <a
                  href={member.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full glassmorphism flex items-center justify-center text-[#fbfbfb]/70 hover:text-[#e6d38e] hover:border-[#c9a84c]/30 hover:bg-[#fbfbfb]/5 transition-all duration-300"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={member.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full glassmorphism flex items-center justify-center text-[#fbfbfb]/70 hover:text-[#e6d38e] hover:border-[#c9a84c]/30 hover:bg-[#fbfbfb]/5 transition-all duration-300"
                  aria-label={`${member.name} GitHub`}
                >
                  <Github size={16} />
                </a>
                <a
                  href={member.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full glassmorphism flex items-center justify-center text-[#fbfbfb]/70 hover:text-[#e6d38e] hover:border-[#c9a84c]/30 hover:bg-[#fbfbfb]/5 transition-all duration-300"
                  aria-label={`${member.name} Twitter`}
                >
                  <Twitter size={16} />
                </a>
              </div> */}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
