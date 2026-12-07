import React, { useState } from 'react';
import { Play, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const WorkSection = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Cinematic Edit',
      thumbnail:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 2,
      title: 'Wedding Highlights',
      thumbnail:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 3,
      title: 'YouTube Video',
      thumbnail:
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: 4,
      title: 'Reels Edit',
      thumbnail:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
  ];

  return (
    <section id="work" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              My Best Work
            </h2>
            <p className="mt-2 text-base font-medium text-gray-600">
              A glimpse of my editing style and creativity.
            </p>
          </div>

          <Link
            to={"/work"}
            className="inline-flex items-center gap-1.5 text-base font-bold text-gray-950 hover:text-[#FF6B00] transition-colors self-start sm:self-auto group"
          >
            <span>View All</span>
            <ArrowRight
              size={20}
              strokeWidth={2.5}
              className="text-[#FF6B00] group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* 4 Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedVideo(project)}
              className="group relative h-[230px] sm:h-[220px] rounded-2xl overflow-hidden cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_35px_rgba(0,0,0,0.16)] transition-all duration-300"
            >
              {/* Thumbnail Image */}
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Dark Bottom Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Center Play Button matching image style */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-black/45 border-2 border-white flex items-center justify-center backdrop-blur-[2px] group-hover:scale-110 group-hover:bg-[#FF6B00] group-hover:border-[#FF6B00] transition-all duration-300">
                  <Play size={22} className="ml-0.5 fill-white text-white" />
                </div>
              </div>

              {/* Bottom Title */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <h3 className="text-[17px] font-bold text-white tracking-wide drop-shadow">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Lightbox Modal on Card Click */}
      {selectedVideo && (
        <div
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-gray-950 rounded-2xl overflow-hidden shadow-2xl border border-gray-800"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-800">
              <h4 className="text-white font-bold text-lg">
                {selectedVideo.title} — Sahebaz Editz
              </h4>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
                aria-label="Close Video"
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

export default WorkSection;