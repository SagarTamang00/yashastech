import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, House, BriefcaseBusiness, Users, Mail } from "lucide-react";

const navLinks = [
  { id: "home", href: "#home", icon: House, label: "Home" },
  { id: "about", href: "#about", icon: BriefcaseBusiness, label: "About Us" },
  { id: "team", href: "#team", icon: Users, label: "Team" },
  { id: "contact", href: "#contact", icon: Mail, label: "Contact Us" },
];

const MOBILE_HEADER_HEIGHT = 64; // px — keep in sync with py-4 + icon height

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /* ── Intersection observer for active section ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: "-30% 0px -50% 0px", threshold: 0.1 },
    );

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      navLinks.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  /* ── Lock body scroll when mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  /* ── Smooth scroll with header offset ── */
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (!element) return;

    // On mobile the fixed header is 64 px; on desktop there's no top bar
    const isMobile = window.innerWidth < 768;
    const offset = isMobile ? MOBILE_HEADER_HEIGHT + 8 : 0;

    const top =
      element.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <>
      {/* ── Desktop-only logo (top-left) ── */}
      {/* ── Desktop-only logo (top-left) ── */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden md:block fixed top-8 left-8 z-50"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="block"
        >
          <img
            src="/final.jpeg"
            alt="Yashas Tech Logo"
            className="h-14 w-14 rounded-full object-cover shadow-lg shadow-blue-500/20"
          />
        </a>
      </motion.div>

      {/* ── Desktop vertical pill nav (right-center) ── */}
      <motion.nav
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="hidden md:flex fixed right-8 top-1/2 -translate-y-1/2 z-50"
      >
        <div className="flex flex-col gap-4 p-3 rounded-full bg-[#051650]/70 backdrop-blur-xl border border-white/10 shadow-2xl">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;

            return (
              <div key={link.id} className="relative group">
                <button
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`
                    relative w-12 h-12 rounded-full flex items-center justify-center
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
                      className="absolute inset-0 rounded-full bg-[#c9a84c] blur-md opacity-40 -z-10"
                    />
                  )}
                </button>

                {/* Tooltip */}
                <div
                  className="
                  absolute right-16 top-1/2 -translate-y-1/2
                  px-3 py-1.5 rounded-lg
                  bg-[#051650] border border-[#c9a84c]/20
                  text-white text-sm whitespace-nowrap
                  opacity-0 group-hover:opacity-100
                  translate-x-2 group-hover:translate-x-0
                  transition-all duration-300 pointer-events-none
                "
                >
                  {link.label}
                </div>
              </div>
            );
          })}
        </div>
      </motion.nav>

      {/* ── Mobile top header ── */}
      <div
        className="md:hidden fixed top-0 left-0 w-full z-50
          bg-[#051650]/90 backdrop-blur-xl border-b border-white/10"
        style={{ height: MOBILE_HEADER_HEIGHT }}
      >
        <div className="flex items-center justify-between h-full px-5">
          {/* Logo — restored & visible */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="text-[#fbfbfb] font-bold text-lg tracking-wide"
          >
            YASHAS <span className="font-light text-[#c9a84c]">TECH</span>
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* ── Mobile full-screen drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed inset-0 z-40 bg-black/40"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden fixed left-0 w-full z-50
                bg-[#051650]/98 backdrop-blur-xl
                border-b border-white/10
                shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              style={{ top: MOBILE_HEADER_HEIGHT }}
            >
              <nav className="flex flex-col p-4 gap-2">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeSection === link.id;

                  return (
                    <button
                      key={link.id}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`
                        flex items-center gap-4
                        w-full text-left
                        py-3.5 px-4 rounded-xl
                        transition-all duration-200
                        ${
                          isActive
                            ? "bg-[#c9a84c]/15 text-[#c9a84c] border border-[#c9a84c]/20"
                            : "text-white hover:bg-white/5 border border-transparent"
                        }
                      `}
                    >
                      <span
                        className={`
                        w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0
                        ${isActive ? "bg-[#c9a84c]/20" : "bg-white/5"}
                      `}
                      >
                        <Icon size={17} />
                      </span>
                      <span className="font-medium text-base">
                        {link.label}
                      </span>

                      {isActive && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Bottom padding so it doesn't feel cut off */}
              <div className="h-4" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
