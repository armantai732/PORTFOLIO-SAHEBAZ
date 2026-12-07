
import React from 'react';
import { Play, MailCheck } from 'lucide-react';
import banner from '../assets/herobanner.png';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-[600px] lg:min-h-[650px] overflow-hidden flex items-center"
    >
      {/* Full Width Background Image */}
      <img
        src={banner}
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-white/35 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-7 space-y-6 text-left">

            <div className="inline-block">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold text-[#D97706] bg-[#FDE68A]/55">
                Professional Video Editor
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-gray-950 leading-[1.12]">
              Turn Your Ideas <br />
              Into <span className="text-[#FF7A00]">Stunning</span> Videos
            </h1>

            <p className="text-base sm:text-lg font-medium text-gray-700 max-w-md leading-relaxed">
              Professional Video Editing Services for <br className="hidden sm:inline" />
              YouTube, Instagram, Reels and More.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">

              <Link
                to="/work"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[15px] font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] hover:from-[#FF9100] hover:to-[#E66400] shadow-lg transition-all duration-200 active:scale-95"
              >
                <span>View My Work</span>
                <Play size={15} className="fill-white text-white" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[15px] font-bold text-gray-900 bg-white border border-gray-400 hover:border-[#FF7A00] hover:text-[#FF7A00] transition-all duration-200 active:scale-95"
              >
                <span>Contact Me</span>
                <MailCheck size={17} />
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
