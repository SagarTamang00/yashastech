import React from 'react';
import Navbar from './components/Navbar';
import BackgroundGlow from './components/BackgroundGlow';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#051650] text-[#fbfbfb] selection:bg-[#c9a84c] selection:text-[#051650]">
      {/* Dynamic Ambient Background */}
      <BackgroundGlow />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="relative z-10">
        {/* Hero Landing */}
        <Hero />

        {/* About & Pillars Section */}
        <About />

        {/* Professional Team Grid */}
        <Team />

        {/* Contact Coordinates & Form */}
        <Contact />
      </main>

      {/* Agency Footer */}
      <Footer />
    </div>
  );
}
