import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbybfwVGzwEx_aGQv_shOE4GB2_RtX7rHdkPkD--K3i8m9AP7kydCsbBdETF9oIRA4MwrQ/exec",
        {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify(formData),
        },
      );

      // ✅ ALWAYS assume success
      setIsSubmitted(true);

      // clear form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      // hide message after 3 sec
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden z-10 border-t border-[#fbfbfb]/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs md:text-sm font-bold tracking-widest text-[#c9a84c] uppercase block mb-3"
          >
            Connect With Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold text-[#fbfbfb] tracking-tight"
          >
            Let's Shape the Future Together
          </motion.h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-10 text-left"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-[#fbfbfb]">
                Ready to start your next premium engineering project?
              </h3>
              <p className="text-base md:text-lg text-[#fbfbfb]/70 font-light leading-relaxed">
                Contact our architect team to discuss custom integrations,
                product designs, or dedicated engineering support. We usually
                respond within one business day.
              </p>
            </div>

            {/* Coordinates List */}
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-xl glassmorphism flex items-center justify-center text-[#c9a84c] border border-[#fbfbfb]/8 group-hover:border-[#c9a84c]/30 group-hover:bg-[#fbfbfb]/5 transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#fbfbfb]/50 uppercase">
                    Email Us
                  </h4>
                  <a
                    href="mailto:info@yashastech.com"
                    className="text-base font-semibold text-[#fbfbfb] hover:text-[#e6d38e] transition-colors"
                  >
                    yashastechteam@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-xl glassmorphism flex items-center justify-center text-[#c9a84c] border border-[#fbfbfb]/8 group-hover:border-[#c9a84c]/30 group-hover:bg-[#fbfbfb]/5 transition-all duration-300">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#fbfbfb]/50 uppercase">
                    Call Us
                  </h4>
                  <a
                    href="tel:+15551234567"
                    className="text-base font-semibold text-[#fbfbfb] hover:text-[#e6d38e] transition-colors"
                  >
                    +977 9823517574
                  </a>
                </div>
              </div>

              {/* Address */}
              {/* <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 rounded-xl glassmorphism flex items-center justify-center text-[#c9a84c] border border-[#fbfbfb]/8 group-hover:border-[#c9a84c]/30 group-hover:bg-[#fbfbfb]/5 transition-all duration-300">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#fbfbfb]/50 uppercase">
                      Visit Our Office
                    </h4>
                    <p className="text-base font-semibold text-[#fbfbfb]">
                      100 Innovation Way, Suite 400, Tech City
                    </p>
                  </div>
                </div> */}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="h-full p-8 md:p-10 rounded-2xl glassmorphism border border-[#fbfbfb]/8 relative overflow-hidden flex flex-col justify-center">
              {/* Form border styling overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/5 via-transparent to-[#e6d38e]/5 opacity-50 pointer-events-none" />

              <form
                onSubmit={handleSubmit}
                className="space-y-6 relative z-10 text-left"
              >
                {/* Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-semibold tracking-wide text-[#fbfbfb]"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#051650]/40 border border-[#fbfbfb]/12 text-[#fbfbfb] placeholder-[#fbfbfb]/40 focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all duration-300"
                  />
                </div>
                {/* Phone */}
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-semibold tracking-wide text-[#fbfbfb]"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#051650]/40 border border-[#fbfbfb]/12 text-[#fbfbfb] placeholder-[#fbfbfb]/40 focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold tracking-wide text-[#fbfbfb]"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#051650]/40 border border-[#fbfbfb]/12 text-[#fbfbfb] placeholder-[#fbfbfb]/40 focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all duration-300"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold tracking-wide text-[#fbfbfb]"
                  >
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project requirements..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#051650]/40 border border-[#fbfbfb]/12 text-[#fbfbfb] placeholder-[#fbfbfb]/40 focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  id="contact-submit"
                  className="w-full py-4 rounded-xl font-bold tracking-wide text-[#051650] bg-gradient-to-r from-[#c9a84c] to-[#e6d38e] hover:shadow-[0_0_20px_rgba(201,168,76,0.35)] transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-[#051650] border-t-transparent rounded-full animate-spin" />
                  ) : isSubmitted ? (
                    <span>Message Sent!</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>

                {/* Success alert */}
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-green-500/10 border border-green-500/35 text-green-200 text-sm font-semibold text-center"
                  >
                    Thank you! Your message has been sent successfully.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
