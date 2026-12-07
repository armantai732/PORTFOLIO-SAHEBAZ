import React, { useState } from 'react';
import { Play, ArrowRight, X, Film, Sparkles } from 'lucide-react';

const WorkPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const categories = ['All', 'Reels', 'YouTube', 'Wedding', 'Cinematic', 'Others'];

  const projects = [
    {
      id: 1,
      title: 'Cinematic Travel Edit',
      category: 'Cinematic',
      tag: '4K Grade',
      thumbnail:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 2,
      title: 'Wedding Highlights',
      category: 'Wedding',
      tag: 'Story Cut',
      thumbnail:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 3,
      title: 'YouTube Video',
      category: 'YouTube',
      tag: 'Retention Edit',
      thumbnail:
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 4,
      title: 'Reels Edit',
      category: 'Reels',
      tag: 'Fast Paced',
      thumbnail:
        'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 5,
      title: 'Product Video',
      category: 'Others',
      tag: 'Commercial',
      thumbnail:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 6,
      title: 'Festival Edit',
      category: 'Reels',
      tag: 'Motion FX',
      thumbnail:
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 7,
      title: 'Documentary Story Cut',
      category: 'YouTube',
      tag: 'Sound Design',
      thumbnail:
        'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 8,
      title: 'Pre-Wedding Teaser',
      category: 'Wedding',
      tag: 'Cinematic LUT',
      thumbnail:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
  ];

  const filteredByCategory =
    activeCategory === 'All'
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  const visibleProjects = showAllProjects
    ? filteredByCategory
    : filteredByCategory.slice(0, 6);

  return (
    <section id="work" className="relative bg-[#FFFDFB] overflow-hidden">
      {/* 1. Top Header Banner with Film Reel Graphic */}
      <div className="relative bg-gradient-to-r from-[#FBF6EE] via-[#FDF7F0] to-[#FBE6CA] py-14 sm:py-16 border-b border-amber-200/50">
        {/* Subtle Warm Glow */}
        <div className="pointer-events-none absolute -top-12 right-4 w-80 h-80 rounded-full bg-gradient-to-br from-[#FFBA52]/30 to-[#FF7A00]/15 blur-3xl" />

        {/* Decorative Film Reel Visual on Right */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-64 sm:w-96 flex items-center justify-end overflow-hidden opacity-90">
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=700&q=80"
            alt="Film Reel"
            className="w-64 sm:w-80 h-64 sm:h-80 object-cover rounded-full translate-x-14 -translate-y-4 mix-blend-multiply opacity-75 ring-8 ring-amber-200/30"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-gray-950 tracking-tight">
            My Work
          </h2>
          <p className="mt-2.5 text-base sm:text-lg font-medium text-gray-700">
            Explore my latest video editing projects.
          </p>
        </div>
      </div>

      {/* 2. Filter Tabs + Video Grid Container */}
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10 pt-9 pb-20">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-9">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setShowAllProjects(false);
                }}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FFA000] to-[#FF7300] text-white shadow-[0_6px_18px_rgba(255,122,0,0.32)] scale-[1.02]'
                    : 'bg-[#FDF7F0] text-gray-800 border border-amber-200/80 hover:border-[#FF8C00] hover:text-[#E66500] hover:bg-[#FFF3E4]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 2-Column Video Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedVideo(project)}
              className="group relative h-[220px] sm:h-[255px] rounded-3xl overflow-hidden cursor-pointer ring-1 ring-amber-200/60 shadow-[0_12px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_42px_rgba(230,101,0,0.18)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Video Thumbnail */}
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Bottom & Top Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

              {/* Top Category & Style Pill */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white bg-black/55 backdrop-blur-md border border-white/15">
                  <Film size={12} className="text-[#FFA800]" />
                  <span>{project.category}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-[#FFE4B5] bg-black/50 backdrop-blur-md border border-amber-300/20">
                  <Sparkles size={11} className="text-[#FFA800]" />
                  <span>{project.tag}</span>
                </span>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/15 border-2 border-white flex items-center justify-center backdrop-blur-sm group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-[#FFA000] group-hover:to-[#FF7300] group-hover:border-transparent shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-300">
                  <Play size={24} className="ml-0.5 fill-white text-white" />
                </div>
              </div>

              {/* Project Title */}
              <div className="absolute bottom-4 left-5 right-5 text-center">
                <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-wide drop-shadow">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Outlined Pill CTA Button */}
        {filteredByCategory.length > 4 && (
          <div className="mt-11 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllProjects(!showAllProjects)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-[#D96000] bg-gradient-to-r from-[#FFFDF9] to-[#FFF5E8] border border-[#FDBA74] hover:from-[#FFF4E6] hover:to-[#FFE8CC] shadow-[0_6px_18px_rgba(255,138,0,0.08)] transition-all duration-200 active:scale-95"
            >
              <span>
                {showAllProjects ? 'Show Less Projects' : 'View More Projects'}
              </span>
              <ArrowRight size={17} strokeWidth={2.5} className="text-[#FF7A00]" />
            </button>
          </div>
        )}
      </div>

      {/* Bottom Warm Orange Wave Accent */}
      <div className="pointer-events-none relative w-full h-14 sm:h-20 overflow-hidden">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0 70C360 120 720 10 1080 55C1260 78 1380 65 1440 50V120H0V70Z"
            fill="#FFE2BA"
            fillOpacity="0.65"
          />
          <path
            d="M0 90C420 40 840 115 1440 65V120H0V90Z"
            fill="#FF9800"
            fillOpacity="0.88"
          />
        </svg>
      </div>

      {/* Video Preview Modal */}
      {selectedVideo && (
        <div
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-gray-950 rounded-3xl overflow-hidden shadow-2xl border border-amber-500/20"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800/90 bg-gradient-to-r from-gray-950 to-gray-900">
              <div>
                <h4 className="text-white font-extrabold text-lg">
                  {selectedVideo.title}
                </h4>
                <span className="text-xs font-bold text-[#FF9800]">
                  {selectedVideo.category} &bull; {selectedVideo.tag} &bull; Sahebaz Editz
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
                aria-label="Close Modal"
              >
                <X size={22} />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                src={selectedVideo.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkPage;