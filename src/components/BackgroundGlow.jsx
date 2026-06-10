import React from 'react';

export default function BackgroundGlow() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Left Golden Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-glow-gold filter blur-[80px] animate-float-slow opacity-75" />

      {/* Center Right Blue/Indigo Glow */}
      <div className="absolute top-[30%] right-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full bg-glow-blue filter blur-[100px] animate-float-slower opacity-80" />

      {/* Bottom Left Indigo/Purple Glow */}
      <div className="absolute bottom-[-10%] left-[10%] w-[55vw] h-[55vw] max-w-[650px] max-h-[650px] rounded-full bg-glow-blue filter blur-[90px] animate-float-slow opacity-60" />

      {/* Subtle overlay grid for tech aesthetic */}
      <div className="absolute inset-0 bg-[radial-gradient(transparent_1px,#051650_1px)] bg-[size:24px_24px] opacity-15 pointer-events-none" />
    </div>
  );
}
