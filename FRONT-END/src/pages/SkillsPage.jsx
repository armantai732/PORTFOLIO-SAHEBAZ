import React from 'react';

const SkillsPage = () => {
  const softwareList = [
    {
      name: 'Adobe Premiere Pro',
      icon: (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#00005B" />
          <text
            x="32"
            y="40"
            textAnchor="middle"
            fill="#9999FF"
            fontSize="24"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            Pr
          </text>
        </svg>
      ),
    },
    {
      name: 'After Effects',
      icon: (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#00005B" />
          <text
            x="32"
            y="40"
            textAnchor="middle"
            fill="#9999FF"
            fontSize="24"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            Ae
          </text>
        </svg>
      ),
    },
    {
      name: 'DaVinci Resolve',
      icon: (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#18181B" />
          <circle cx="32" cy="23" r="8.5" fill="#38BDF8" />
          <circle cx="32" cy="23" r="2.2" fill="#18181B" />
          <circle cx="24.2" cy="36.5" r="8.5" fill="#A3E635" />
          <circle cx="24.2" cy="36.5" r="2.2" fill="#18181B" />
          <circle cx="39.8" cy="36.5" r="8.5" fill="#F43F5E" />
          <circle cx="39.8" cy="36.5" r="2.2" fill="#18181B" />
        </svg>
      ),
    },
    {
      name: 'CapCut',
      icon: (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <path
            d="M19 22L45 36M45 22L19 36M19 22V26M45 22V26M19 42L45 28M45 42L19 28M19 42V38M45 42V38"
            stroke="#111827"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: 'Final Cut Pro',
      icon: (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
          <defs>
            <linearGradient id="fcpGrad" x1="10" y1="14" x2="54" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FACC15" />
              <stop offset="50%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>
          <g transform="rotate(-10 14 20)">
            <rect x="12" y="13" width="38" height="8" rx="2.5" fill="#27272A" />
            <path d="M18 13L23 21M28 13L33 21M38 13L43 21" stroke="#FFFFFF" strokeWidth="2.4" />
          </g>
          <rect x="13" y="23" width="39" height="28" rx="6" fill="url(#fcpGrad)" />
          <circle cx="32.5" cy="37" r="7" fill="#FFFFFF" fillOpacity="0.9" />
          <path d="M30.5 33.5L36 37L30.5 40.5V33.5Z" fill="#EF4444" />
        </svg>
      ),
    },
  ];

  const otherSkills = [
    { name: 'Video Editing', percentage: 95, hasAccent: false },
    { name: 'Color Grading', percentage: 92, hasAccent: false },
    { name: 'Motion Graphics', percentage: 90, hasAccent: false },
    { name: 'Content Creation', percentage: 90, hasAccent: true },
  ];

  return (
    <section id="skills" className="relative bg-white overflow-hidden">
      {/* 1. Top Warm Header Banner with Floating Tool Icons */}
      <div className="relative bg-gradient-to-r from-[#FCF8F3] via-[#FDF9F4] to-[#FCEAD4] py-12 sm:py-16 border-b border-orange-100/70">
        {/* Soft Orange Glow */}
        <div className="pointer-events-none absolute -top-10 right-4 w-80 h-80 rounded-full bg-[#FFCA7A]/35 blur-2xl" />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          {/* Left Title & Subtitle */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-gray-950 tracking-tight">
              My Skills
            </h2>
            <p className="mt-2.5 text-base sm:text-lg font-medium text-gray-700 max-w-sm leading-snug">
              Tools &amp; technologies I use <br className="hidden sm:inline" />
              to bring your ideas to life.
            </p>
          </div>

          {/* Right Floating Software Badges & Clapperboard Collage */}
          <div className="relative flex items-center justify-end gap-3 sm:gap-4 pr-2 sm:pr-6">
            {/* Pr Badge */}
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#00005B] shadow-lg flex items-center justify-center translate-y-2">
              <span className="text-[#9999FF] font-bold text-xl sm:text-2xl">Pr</span>
            </div>

            {/* Middle Column: Ae + CapCut */}
            <div className="flex flex-col gap-3 -translate-y-1">
              <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-[#00005B] shadow-lg flex items-center justify-center">
                <span className="text-[#9999FF] font-bold text-lg sm:text-xl">Ae</span>
              </div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-lg border border-gray-100 flex items-center justify-center translate-x-2">
                <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                  <path
                    d="M10 13L30 23M30 13L10 23M10 13V16M30 13V16M10 27L30 17M30 27L10 17M10 27V24M30 27V24"
                    stroke="#111827"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* DaVinci Resolve Badge + Mini Clapperboard */}
            <div className="flex flex-col items-end gap-2">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#18181B] shadow-lg flex items-center justify-center -translate-y-2">
                <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none">
                  <circle cx="20" cy="13" r="5.5" fill="#38BDF8" />
                  <circle cx="14.5" cy="23" r="5.5" fill="#A3E635" />
                  <circle cx="25.5" cy="23" r="5.5" fill="#F43F5E" />
                </svg>
              </div>
              {/* Mini Tilted Clapperboard */}
              <svg
                viewBox="0 0 80 65"
                className="w-14 sm:w-16 h-auto drop-shadow-md rotate-[-10deg] translate-x-2"
                fill="none"
              >
                <rect x="10" y="10" width="58" height="9" rx="2" fill="#18181B" />
                <path d="M18 10L24 19M32 10L38 19M46 10L52 19" stroke="#F3F4F6" strokeWidth="3" />
                <rect x="10" y="21" width="58" height="36" rx="4" fill="#18181B" />
                <circle cx="39" cy="39" r="8" fill="#FFFFFF" />
                <path d="M37 35.5L43 39L37 42.5V35.5Z" fill="#18181B" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Skills Body */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-10 pb-16">
        {/* Centered Subheading: Editing Software */}
        <h3 className="text-center text-xl sm:text-2xl font-extrabold text-gray-950 mb-7">
          Editing Software
        </h3>

        {/* 5 Software Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {softwareList.map((software, index) => (
            <div
              key={index}
              className="bg-[#FDFBF9] hover:bg-white rounded-2xl border border-[#EFE8E0] shadow-[0_6px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.07)] py-6 px-4 flex flex-col items-center justify-center text-center transition-all duration-200"
            >
              <div className="mb-3">{software.icon}</div>
              <p className="text-sm sm:text-[15px] font-bold text-gray-900 leading-snug">
                {software.name}
              </p>
            </div>
          ))}
        </div>

        {/* Other Skills Progress Bars Section */}
        <div className="mt-12">
          <h3 className="text-xl sm:text-2xl font-extrabold text-gray-950 mb-6">
            Other Skills
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {otherSkills.map((skill, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <span>{skill.name}</span>
                    {skill.hasAccent && (
                      <span className="inline-flex items-center text-[#FF8C00] text-xs font-extrabold">
                        &#10148;&#10148;
                      </span>
                    )}
                  </span>
                  <span className="text-base font-extrabold text-gray-950">
                    {skill.percentage}%
                  </span>
                </div>

                {/* Progress Bar Track */}
                <div className="w-full h-2.5 bg-gray-200/80 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FFB300] to-[#FF7A00]"
                    style={{ width: `${skill.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Highlight Banner: Always Learning New Skills */}
        <div className="mt-12 bg-[#FAF6F2] border border-[#F1E7DC] rounded-2xl px-6 py-5 sm:px-8 sm:py-6 flex items-center gap-5">
          {/* Glowing Lightbulb Icon */}
          <div className="shrink-0">
            <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" fill="none">
              <defs>
                <radialGradient id="bulbGlow" cx="50%" cy="45%" r="50%">
                  <stop offset="0%" stopColor="#FFE066" />
                  <stop offset="100%" stopColor="#FF8C00" />
                </radialGradient>
              </defs>
              {/* Rays */}
              <path
                d="M32 6V11M13 14L17 18M51 14L47 18M7 31H12M52 31H57"
                stroke="#FFA800"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Bulb Glass */}
              <path
                d="M20 31C20 24.3726 25.3726 19 32 19C38.6274 19 44 24.3726 44 31C44 35.6 41.4 39.6 37.6 41.6C36.8 42 36.3 42.8 36.3 43.7V45H27.7V43.7C27.7 42.8 27.2 42 26.4 41.6C22.6 39.6 20 35.6 20 31Z"
                fill="url(#bulbGlow)"
              />
              {/* Filament */}
              <path
                d="M28 33L30.5 30L33.5 33L36 30"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Base */}
              <rect x="27" y="46" width="10" height="3.5" rx="1.5" fill="#4B5563" />
              <rect x="28.5" y="50.5" width="7" height="3.5" rx="1.5" fill="#374151" />
            </svg>
          </div>

          <div>
            <h4 className="text-lg sm:text-xl font-extrabold text-gray-950">
              Always Learning New Skills
            </h4>
            <p className="text-sm sm:text-base font-medium text-gray-700 mt-0.5">
              to deliver <span className="font-bold text-gray-900">better</span> results.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Right Orange Wave Accent */}
      <div className="pointer-events-none relative w-full h-12 sm:h-16 overflow-hidden">
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M720 110C960 95 1180 35 1440 15V110H720Z"
            fill="#FFD494"
            fillOpacity="0.6"
          />
          <path
            d="M820 110C1050 90 1240 45 1440 30V110H820Z"
            fill="#FF9800"
            fillOpacity="0.9"
          />
        </svg>
      </div>
    </section>
  );
};

export default SkillsPage;