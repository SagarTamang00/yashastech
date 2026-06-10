import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, House, BriefcaseBusiness, Users, Mail } from "lucide-react";

const navLinks = [
  {
    id: "home",
    href: "#home",
    icon: House,
    label: "Home",
  },
  {
    id: "about",
    href: "#about",
    icon: BriefcaseBusiness,
    label: "About Us",
  },
  {
    id: "team",
    href: "#team",
    icon: Users,
    label: "Team",
  },
  {
    id: "contact",
    href: "#contact",
    icon: Mail,
    label: "Contact Us",
  },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => {
      navLinks.forEach((link) => {
        const el = document.getElementById(link.id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);

    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-8 left-8 z-50"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="text-[#fbfbfb] font-bold text-xl md:text-2xl tracking-wide"
        >
          YASHAS <span className="font-light text-[#c9a84c]">TECH</span>
        </a>
      </motion.div>

      {/* Desktop Vertical Navigation */}
      <motion.nav
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="hidden md:flex fixed right-8 top-1/2 -translate-y-1/2 z-50"
      >
        <div
          className="
            flex flex-col gap-4
            p-3
            rounded-full
            bg-[#051650]/70
            backdrop-blur-xl
            border border-white/10
            shadow-2xl
          "
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;

            return (
              <div key={link.id} className="relative group">
                <button
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`
                    relative
                    w-12 h-12
                    rounded-full
                    flex items-center justify-center
                    transition-all duration-300
                    ${
                      isActive
                        ? "bg-gradient-to-br from-[#c9a84c] to-[#e6d38e] text-[#051650] shadow-lg shadow-[#c9a84c]/40 scale-110"
                        : "text-white hover:bg-white/10 hover:scale-105"
                    }
                  `}
                >
                  <Icon size={20} />

                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="
                        absolute
                        inset-0
                        rounded-full
                        bg-[#c9a84c]
                        blur-md
                        opacity-40
                        -z-10
                      "
                    />
                  )}
                </button>

                {/* Tooltip */}
                <div
                  className="
                    absolute
                    right-16
                    top-1/2
                    -translate-y-1/2
                    px-3 py-1.5
                    rounded-lg
                    bg-[#051650]
                    border border-[#c9a84c]/20
                    text-white text-sm
                    whitespace-nowrap
                    opacity-0
                    group-hover:opacity-100
                    translate-x-2
                    group-hover:translate-x-0
                    transition-all duration-300
                    pointer-events-none
                  "
                >
                  {link.label}
                </div>
              </div>
            );
          })}
        </div>
      </motion.nav>

      {/* Mobile Header */}
      <div
        className="
          md:hidden
          fixed top-0 left-0 w-full
          z-50
          bg-[#051650]/90
          backdrop-blur-xl
          border-b border-white/10
        "
      >
        <div className="flex justify-between items-center px-6 py-4">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="text-[#fbfbfb] font-bold text-xl"
          >
            YASHAS <span className="text-[#c9a84c]">TECH</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{ duration: 0.3 }}
            className="
              md:hidden
              fixed
              top-[72px]
              left-0
              w-full
              bg-[#051650]/95
              backdrop-blur-xl
              z-40
            "
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;

                return (
                  <button
                    key={link.id}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`
                      flex items-center gap-4
                      py-3 px-4
                      rounded-xl
                      transition-all
                      ${
                        isActive
                          ? "bg-[#c9a84c]/10 text-[#c9a84c]"
                          : "text-white hover:bg-white/5"
                      }
                    `}
                  >
                    <Icon size={18} />
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
