import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
  const services = [
    {
      id: 1,
      title: 'Video Editing',
      description: 'Transform your raw footage into stunning videos.',
      icon: (
        /* Custom Orange Clapperboard Icon */
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
          <defs>
            <linearGradient id="orangeClap" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#FF6B00" />
            </linearGradient>
          </defs>
          <g transform="rotate(-10 14 22)">
            <rect x="12" y="13" width="38" height="8" rx="2.5" fill="url(#orangeClap)" />
            <path d="M18 13L23 21M28 13L33 21M38 13L43 21" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <rect x="14" y="24" width="38" height="27" rx="4" fill="url(#orangeClap)" />
          <path d="M27 33V42M39 33V42M27 37.5H39" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Color Grading',
      description: 'Get the perfect look & feel for your videos.',
      icon: (
        /* Custom DaVinci-style RGB Color Wheels inside Dark Rounded Square */
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
          <rect x="10" y="10" width="44" height="44" rx="12" fill="#18181B" />
          {/* Top Blue Circle */}
          <circle cx="32" cy="24" r="10.5" fill="#38BDF8" fillOpacity="0.92" />
          <circle cx="32" cy="24" r="3" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Bottom Left Lime/Green Circle */}
          <circle cx="24.5" cy="37.5" r="10.5" fill="#A3E635" fillOpacity="0.92" />
          <circle cx="24.5" cy="37.5" r="3" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Bottom Right Red/Pink Circle */}
          <circle cx="39.5" cy="37.5" r="10.5" fill="#F43F5E" fillOpacity="0.92" />
          <circle cx="39.5" cy="37.5" r="3" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Motion Graphics',
      description: 'Add creative motion elements.',
      icon: (
        /* Custom Blue 3D Stacked Layers Icon */
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
          {/* Bottom Layer */}
          <path d="M32 50L13 39L32 28L51 39L32 50Z" fill="#0284C7" />
          {/* Middle Layer */}
          <path d="M32 42L13 31L32 20L51 31L32 42Z" fill="#0EA5E9" />
          {/* Top Layer */}
          <path d="M32 34L13 23L32 12L51 23L32 34Z" fill="#38BDF8" />
          {/* Center White Diamond Accent */}
          <circle cx="32" cy="23" r="2.2" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Reels Editing',
      description: 'Create engaging short form content.',
      icon: (
        /* Custom Orange Instagram Reels Style Icon */
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
          <defs>
            <linearGradient id="reelsGrad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#FF6B00" />
            </linearGradient>
          </defs>
          <rect x="11" y="11" width="42" height="42" rx="11" fill="url(#reelsGrad)" />
          <line x1="11" y1="22" x2="53" y2="22" stroke="#FFFFFF" strokeWidth="2.8" />
          <line x1="23" y1="11" x2="28" y2="22" stroke="#FFFFFF" strokeWidth="2.8" />
          <line x1="37" y1="11" x2="42" y2="22" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M28 30.5L40 37.5L28 44.5V30.5Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 5,
      title: 'Cinematic Edits',
      description: 'Make your videos cinematic & professional.',
      icon: (
        /* Custom Black Film Strip Play Icon */
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
          <rect x="13" y="11" width="38" height="42" rx="5" fill="#18181B" />
          {/* Left Sprocket Holes */}
          <rect x="16" y="16" width="3.5" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="16" y="24" width="3.5" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="16" y="32" width="3.5" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="16" y="40" width="3.5" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="16" y="47" width="3.5" height="3" rx="0.8" fill="#FFFFFF" />
          {/* Right Sprocket Holes */}
          <rect x="44.5" y="16" width="3.5" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="44.5" y="24" width="3.5" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="44.5" y="32" width="3.5" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="44.5" y="40" width="3.5" height="4" rx="0.8" fill="#FFFFFF" />
          <rect x="44.5" y="47" width="3.5" height="3" rx="0.8" fill="#FFFFFF" />
          {/* Center White Play Triangle */}
          <path d="M27.5 25L40 32L27.5 39V25Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 6,
      title: 'YouTube Editing',
      description: 'Grow your channel with high-quality edits.',
      icon: (
        /* Custom Red YouTube Rounded Play Icon */
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
          <rect x="9" y="15" width="46" height="34" rx="10" fill="#FF1E1E" />
          <path d="M27.5 24.5L40.5 32L27.5 39.5V24.5Z" fill="#FFFFFF" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="relative bg-[#FAF6F0] overflow-hidden">
      {/* 1. Luxury Split Header Banner */}
      <div className="relative bg-gradient-to-br from-[#FBF5EC] via-[#FFFDF9] to-[#F7E0BE] py-14 sm:py-16 border-b border-amber-200/60">
        {/* Decorative Ambient Orbs */}
        <div className="pointer-events-none absolute -top-16 right-8 w-80 h-80 rounded-full bg-gradient-to-tr from-[#FF9800]/20 via-[#FFCA6B]/25 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-12 w-64 h-64 rounded-full bg-[#FFD99B]/30 blur-2xl" />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100/90 border border-amber-300/60 text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
              <Sparkles size={13} className="text-[#FF7A00]" />
              <span>Signature Studio Offerings</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-gray-950 tracking-tight leading-[1.08]">
              My <span className="text-[#FF7A00]">Services</span>
            </h2>

            <p className="text-base sm:text-lg font-medium text-gray-700 max-w-md leading-relaxed">
              Professional video editing services <br className="hidden sm:inline" />
              for your needs.
            </p>
          </div>

          {/* Right Framed Clapperboard Showcase */}
          <div className="self-start md:self-center relative rounded-3xl bg-white/80 backdrop-blur-md border border-amber-200/80 px-6 py-4 shadow-[0_14px_34px_rgba(180,95,10,0.1)]">
            <svg
              viewBox="0 0 220 170"
              className="w-36 sm:w-44 h-auto drop-shadow-[0_12px_20px_rgba(0,0,0,0.18)]"
              fill="none"
            >
              {/* Top Open Clapper Arm */}
              <g transform="rotate(-18 28 56)">
                <rect x="26" y="34" width="164" height="22" rx="4" fill="#18181B" />
                <path
                  d="M44 34L58 56H74L60 34H44ZM86 34L100 56H116L102 34H86ZM128 34L142 56H158L144 34H128Z"
                  fill="#F3F4F6"
                />
              </g>
              {/* Main Clapperboard Body */}
              <g transform="rotate(-4 110 105)">
                <rect x="28" y="58" width="164" height="96" rx="8" fill="#18181B" />
                {/* Top Striped Bar of Body */}
                <rect x="28" y="58" width="164" height="20" rx="4" fill="#27272A" />
                <path
                  d="M46 58L60 78H76L62 58H46ZM88 58L102 78H118L104 58H88ZM130 58L144 78H160L146 58H130Z"
                  fill="#F3F4F6"
                />
                {/* Slate Lines */}
                <line x1="42" y1="98" x2="178" y2="98" stroke="#3F3F46" strokeWidth="2" />
                <line x1="42" y1="118" x2="178" y2="118" stroke="#3F3F46" strokeWidth="2" />
                <line x1="42" y1="138" x2="178" y2="138" stroke="#3F3F46" strokeWidth="2" />
                <line x1="110" y1="118" x2="110" y2="152" stroke="#3F3F46" strokeWidth="2" />
                {/* Metal Hinge on Left */}
                <path d="M26 52H48L42 74H26V52Z" fill="#D4D4D8" />
                <circle cx="34" cy="60" r="2.2" fill="#52525B" />
                <circle cx="34" cy="69" r="2.2" fill="#52525B" />
              </g>
              {/* Center White Circular Play Badge */}
              <circle cx="112" cy="108" r="23" fill="#FFFFFF" />
              <path d="M106 98L123 108L106 118V98Z" fill="#18181B" />
            </svg>
          </div>
        </div>
      </div>

      {/* 2. 3-Column Luxury Bento Service Cards */}
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10 pt-12 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-3xl bg-gradient-to-b from-white to-[#FFF9F2] border border-amber-200/75 hover:border-[#FF8C00]/70 p-7 shadow-[0_10px_28px_rgba(24,24,27,0.04)] hover:shadow-[0_18px_40px_rgba(230,101,0,0.13)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Icon Pedestal + Index Tag */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#FAF4EC] group-hover:bg-[#FFF0DC] border border-amber-200/60 flex items-center justify-center transition-colors duration-300">
                    {service.icon}
                  </div>
                  <span className="text-xs font-black tracking-widest text-amber-700/70 bg-amber-100/70 px-2.5 py-1 rounded-full">
                    0{service.id}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-extrabold text-gray-950 tracking-tight group-hover:text-[#D96000] transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="mt-2 text-sm sm:text-[15px] font-medium text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Subtle Bottom Accent Bar */}
              <div className="mt-6 pt-4 border-t border-amber-100 flex items-center justify-between text-xs font-bold text-amber-800/80">
                <span>Tailored Delivery</span>
                <span className="w-6 h-1 rounded-full bg-gradient-to-r from-[#FFA000] to-[#FF6B00] opacity-60 group-hover:w-10 group-hover:opacity-100 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* 3. Luxury Obsidian CTA Banner: "Need a Custom Edit?" */}
        <div className="mt-10 relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#111113] via-[#1A1714] to-[#261A0E] border border-amber-400/25 px-7 py-7 sm:px-10 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_18px_42px_rgba(0,0,0,0.2)]">
          {/* Subtle Gold Glow inside Banner */}
          <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#FF8800]/20 blur-2xl" />

          <div className="relative flex items-center gap-4 text-center sm:text-left">
            {/* Sparkles SVG Icon */}
            <div className="shrink-0 w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                <path
                  d="M21 5C21.8 13.5 23.5 15.2 32 16C23.5 16.8 21.8 18.5 21 27C20.2 18.5 18.5 16.8 10 16C18.5 15.2 20.2 13.5 21 5Z"
                  fill="#FFA800"
                />
                <path
                  d="M11 23C11.4 26.8 12.2 27.6 16 28C12.2 28.4 11.4 29.2 11 33C10.6 29.2 9.8 28.4 6 28C9.8 27.6 10.6 26.8 11 23Z"
                  fill="#FFB800"
                />
              </svg>
            </div>

            <div>
              <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Need a Custom Edit?
              </h4>
              <p className="text-sm sm:text-base font-medium text-amber-100/80 mt-0.5">
                Let&apos;s discuss your project.
              </p>
            </div>
          </div>

          <Link
            to={"/contact"}
            className="relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-[15px] font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] hover:from-[#FF9100] hover:to-[#E66400] shadow-[0_8px_24px_rgba(255,136,0,0.4)] transition-all duration-200 active:scale-95 shrink-0"
          >
            <span>Contact Me</span>
            <ArrowRight size={17} strokeWidth={2.5} />
          </Link>
        </div>
      </div>

      {/* Bottom Warm Amber Wave Accent */}
      <div className="pointer-events-none relative w-full h-12 sm:h-16 overflow-hidden">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0 60C360 110 720 10 1080 55C1260 75 1380 65 1440 50V100H0V60Z"
            fill="#FFE2BA"
            fillOpacity="0.65"
          />
          <path
            d="M0 80C420 35 840 105 1440 60V100H0V80Z"
            fill="#FF9800"
            fillOpacity="0.9"
          />
        </svg>
      </div>
    </section>
  );
};

export default ServicesPage;