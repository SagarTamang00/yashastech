import React from "react";
import { ArrowUp, ArrowRight } from "lucide-react";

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

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleLinkClick = (e, sectionId) => {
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
    <footer className="relative w-full z-10 bg-[#05103a] border-t border-[#fbfbfb]/5 pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start space-y-4 text-left">
            <a
              href="#home"
              onClick={handleScrollToTop}
              className="flex items-center space-x-2 text-[#fbfbfb] font-display font-bold text-xl md:text-2xl tracking-wide group"
              id="footer-logo"
            >
              <span className="font-extrabold tracking-tight">
                YASHAS <span className="font-light text-[#c9a84c]">TECH</span>
              </span>
            </a>
            {/* <p className="text-sm text-[#fbfbfb]/60 font-light max-w-sm leading-relaxed">
              Pioneering high-caliber custom applications, bespoke Artificial
              Intelligence workflows, and high-performance cloud networks.
              Crafted for leaders who value speed, security, and aesthetics.
            </p> */}
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col items-start space-y-4 text-left">
            <h4 className="text-sm font-bold tracking-wider text-[#c9a84c] uppercase font-display">
              Navigation
            </h4>
            <div className="flex flex-col space-y-2.5">
              <a
                href="#home"
                onClick={(e) => handleLinkClick(e, "home")}
                className="text-sm text-[#fbfbfb]/75 hover:text-[#e6d38e] transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={(e) => handleLinkClick(e, "about")}
                className="text-sm text-[#fbfbfb]/75 hover:text-[#e6d38e] transition-colors"
              >
                About Us
              </a>
              <a
                href="#team"
                onClick={(e) => handleLinkClick(e, "team")}
                className="text-sm text-[#fbfbfb]/75 hover:text-[#e6d38e] transition-colors"
              >
                Team
              </a>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "contact")}
                className="text-sm text-[#fbfbfb]/75 hover:text-[#e6d38e] transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Socials & Contact */}
          <div className="md:col-span-4 flex flex-col items-start space-y-4 text-left">
            <h4 className="text-sm font-bold tracking-wider text-[#c9a84c] uppercase font-display">
              Connect
            </h4>
            <p className="text-sm text-[#fbfbfb]/75">
              Join our newsletter for technology insights and agency updates.
            </p>
            <div className="flex w-full max-w-sm rounded-xl border border-[#fbfbfb]/10 bg-[#051650]/40 overflow-hidden focus-within:border-[#c9a84c] transition-colors">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-transparent px-4 py-2 text-sm text-[#fbfbfb] placeholder-[#fbfbfb]/30 focus:outline-none"
              />
              <button
                className="bg-gradient-to-r from-[#c9a84c] to-[#e6d38e] p-2 flex items-center justify-center text-[#051650]"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </div>
            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glassmorphism flex items-center justify-center text-[#fbfbfb]/70 hover:text-[#e6d38e] hover:border-[#c9a84c]/30 hover:bg-[#fbfbfb]/5 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glassmorphism flex items-center justify-center text-[#fbfbfb]/70 hover:text-[#e6d38e] hover:border-[#c9a84c]/30 hover:bg-[#fbfbfb]/5 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glassmorphism flex items-center justify-center text-[#fbfbfb]/70 hover:text-[#e6d38e] hover:border-[#c9a84c]/30 hover:bg-[#fbfbfb]/5 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Area */}
        <div className="border-t border-[#fbfbfb]/5 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-xs text-[#fbfbfb]/40 font-light">
            &copy; {new Date().getFullYear()} Yashas Tech. All rights reserved
          </p>
          <button
            onClick={handleScrollToTop}
            id="back-to-top"
            className="w-10 h-10 rounded-xl glassmorphism flex items-center justify-center text-[#fbfbfb]/70 hover:text-[#e6d38e] hover:border-[#c9a84c]/30 hover:bg-[#fbfbfb]/5 transition-all duration-300 cursor-pointer"
            aria-label="Scroll to Top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
