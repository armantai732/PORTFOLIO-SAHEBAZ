import React, { useMemo, useState } from 'react';
import {
  Clapperboard,
  Plus,
  Search,
  Clock,
  Eye,
  ThumbsUp,
  Share2,
  Video,
  Calendar,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  Play,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

const initialVideos = [
  {
    id: 1,
    title: 'Cinematic Wedding Highlight',
    excerpt: 'Beautiful wedding moments captured with cinematic color grading...',
    category: 'Wedding',
    duration: '03:45',
    views: '48.5K',
    likes: '2.1K',
    status: 'Published',
    date: 'Dec 10, 2025',
    relativeDate: '2 days ago',
    gradient: 'from-amber-400 via-orange-500 to-slate-900',
    videoUrl: 'https://example.com/videos/wedding-highlight',
  },
  {
    id: 2,
    title: 'Travel Vlog | Exploring Mountains',
    excerpt: "Let's explore the nature with crisp drone shots and smooth transitions...",
    category: 'Travel',
    duration: '05:12',
    views: '32.7K',
    likes: '1.5K',
    status: 'Published',
    date: 'Dec 8, 2025',
    relativeDate: '4 days ago',
    gradient: 'from-sky-300 via-teal-200 to-slate-800',
    videoUrl: 'https://example.com/videos/travel-vlog',
  },
  {
    id: 3,
    title: 'Car Edit | Speed & Style',
    excerpt: 'Super car cinematic edit with motion blur and sound design...',
    category: 'Cinematic',
    duration: '04:20',
    views: '71.2K',
    likes: '3.8K',
    status: 'Published',
    date: 'Dec 5, 2025',
    relativeDate: '7 days ago',
    gradient: 'from-slate-300 via-zinc-500 to-slate-900',
    videoUrl: 'https://example.com/videos/car-edit',
  },
  {
    id: 4,
    title: 'Party Vibes | Beat Sync',
    excerpt: 'Enjoy the vibes with high-energy beat sync cuts and neon glow...',
    category: 'Reels',
    duration: '03:50',
    views: '28.9K',
    likes: '1.2K',
    status: 'Draft',
    date: 'Dec 3, 2025',
    relativeDate: '9 days ago',
    gradient: 'from-fuchsia-600 via-indigo-900 to-slate-950',
    videoUrl: 'https://example.com/videos/party-vibes',
  },
  {
    id: 5,
    title: 'Islamic Tribute Video',
    excerpt: 'Peace and blessings edit with calm ambient audio and soft grain...',
    category: 'Others',
    duration: '06:10',
    views: '45.1K',
    likes: '2.7K',
    status: 'Scheduled',
    date: 'Dec 1, 2025',
    relativeDate: '11 days ago',
    gradient: 'from-amber-200 via-orange-300 to-sky-900',
    videoUrl: 'https://example.com/videos/islamic-tribute',
  },
];

const categories = [
  'All Categories',
  'Wedding',
  'Travel',
  'Cinematic',
  'Reels',
  'Others',
];

const topStats = [
  {
    id: 'total-videos',
    label: 'Total Videos',
    value: '25',
    growth: '↑ +12%',
    growthColor: 'text-emerald-600',
    icon: Video,
    iconWrap: 'bg-orange-100 text-orange-500',
    stroke: '#f97316',
    fill: '#ffedd5',
    series: [35, 48, 42, 60, 55, 78, 74],
  },
  {
    id: 'total-views',
    label: 'Total Views',
    value: '125K',
    growth: '↑ +18%',
    growthColor: 'text-emerald-600',
    icon: Eye,
    iconWrap: 'bg-sky-100 text-sky-600',
    stroke: '#0284c7',
    fill: '#e0f2fe',
    series: [28, 40, 50, 46, 68, 72, 88],
  },
  {
    id: 'total-likes',
    label: 'Total Likes',
    value: '8.5K',
    growth: '↑ +10%',
    growthColor: 'text-violet-600',
    icon: ThumbsUp,
    iconWrap: 'bg-purple-100 text-purple-600',
    stroke: '#9333ea',
    fill: '#f3e8ff',
    series: [22, 34, 30, 45, 52, 49, 66],
  },
  {
    id: 'total-shares',
    label: 'Total Shares',
    value: '2.3K',
    growth: '↑ +14%',
    growthColor: 'text-emerald-600',
    icon: Share2,
    iconWrap: 'bg-emerald-100 text-emerald-600',
    stroke: '#10b981',
    fill: '#d1fae5',
    series: [30, 38, 44, 56, 62, 74, 84],
  },
];

function VideosPage({ topBar }) {
  const [videos, setVideos] = useState(initialVideos);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [viewingVideo, setViewingVideo] = useState(null);
  const [editingVideo, setEditingVideo] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    category: 'Wedding',
    duration: '04:00',
    status: 'Published',
    videoUrl: '',
  });

  const counts = useMemo(() => {
    const published = videos.filter((v) => v.status === 'Published').length;
    const draft = videos.filter((v) => v.status === 'Draft').length;
    const scheduled = videos.filter((v) => v.status === 'Scheduled').length;
    return {
      all: Math.max(25, videos.length),
      published: Math.max(22, published),
      draft: Math.max(2, draft),
      scheduled: Math.max(1, scheduled),
    };
  }, [videos]);

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const matchesStatus =
        statusFilter === 'All' || video.status === statusFilter;
      const matchesCategory =
        selectedCategory === 'All Categories' ||
        video.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        video.title.toLowerCase().includes(q) ||
        video.excerpt.toLowerCase().includes(q) ||
        video.category.toLowerCase().includes(q);

      return matchesStatus && matchesCategory && matchesSearch;
    });
  }, [videos, statusFilter, selectedCategory, searchQuery]);

  const handleToggleStatus = (id) => {
    setVideos((prev) =>
      prev.map((v) => {
        if (v.id !== id) return v;
        const nextStatus = v.status === 'Published' ? 'Draft' : 'Published';
        return { ...v, status: nextStatus };
      })
    );
  };

  const handleDelete = (id) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
    if (viewingVideo?.id === id) setViewingVideo(null);
  };

  const openUploadModal = () => {
    setEditingVideo(null);
    setFormData({
      title: '',
      excerpt: '',
      category: 'Wedding',
      duration: '03:30',
      status: 'Published',
      videoUrl: '',
    });
    setIsFormOpen(true);
  };

  const openEditModal = (video) => {
    setEditingVideo(video);
    setFormData({
      title: video.title,
      excerpt: video.excerpt,
      category: video.category,
      duration: video.duration,
      status: video.status,
      videoUrl: video.videoUrl || '',
    });
    setIsFormOpen(true);
  };

  const handleSaveVideo = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingVideo) {
      setVideos((prev) =>
        prev.map((item) =>
          item.id === editingVideo.id
            ? {
                ...item,
                title: formData.title.trim(),
                excerpt:
                  formData.excerpt.trim() ||
                  'Edited showcase clip from Arman Editz...',
                category: formData.category,
                duration: formData.duration.trim() || '03:00',
                status: formData.status,
                videoUrl: formData.videoUrl.trim(),
              }
            : item
        )
      );
    } else {
      const created = {
        id: Date.now(),
        title: formData.title.trim(),
        excerpt:
          formData.excerpt.trim() ||
          'Newly uploaded video edit in portfolio...',
        category: formData.category,
        duration: formData.duration.trim() || '02:45',
        views: '0',
        likes: '0',
        status: formData.status,
        date: 'Dec 15, 2026',
        relativeDate: 'Just now',
        gradient: 'from-orange-300 via-amber-200 to-slate-800',
        videoUrl: formData.videoUrl.trim(),
      };
      setVideos((prev) => [created, ...prev]);
    }

    setIsFormOpen(false);
  };

  const statusTabs = [
    { key: 'All', label: `All Videos (${counts.all})`, dot: null, icon: null },
    {
      key: 'Published',
      label: `Published (${counts.published})`,
      dot: 'bg-emerald-500',
      icon: null,
    },
    {
      key: 'Draft',
      label: `Draft (${counts.draft})`,
      dot: 'bg-slate-400',
      icon: null,
    }
  ];

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-screen p-4 sm:p-6 space-y-5 overflow-x-hidden">
      {topBar}

      {/* Top Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50/90 to-amber-100 border border-orange-100 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 z-10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-sm shadow-orange-200 shrink-0">
            <Clapperboard className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Videos
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Manage your uploaded videos and showcase your work
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openUploadModal}
          className="z-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-orange-200 transition cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Upload Video</span>
        </button>
      </section>

      {/* Top 4 Metric Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {topStats.map((stat) => {
          const Icon = stat.icon;
          const spark = stat.series.map((val, idx) => ({ idx, val }));

          return (
            <div
              key={stat.id}
              className="bg-white rounded-2xl border border-slate-100 p-4 shadow-2xs flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.iconWrap}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-slate-900">
                      {stat.value}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${stat.growthColor}`}
                    >
                      {stat.growth}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              </div>

              <div className="w-20 h-11 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={spark}>
                    <Area
                      type="monotone"
                      dataKey="val"
                      stroke={stat.stroke}
                      strokeWidth={2}
                      fill={stat.fill}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </section>

      {/* Filter Toolbar & Videos Table */}
      <section className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-2xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {statusTabs.map((tab) => {
              const isActive = statusFilter === tab.key;
              const Icon = tab.icon;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-xs shadow-orange-200'
                      : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-orange-50/60 hover:text-orange-600'
                  }`}
                >
                  {tab.dot && (
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isActive ? 'bg-white' : tab.dot
                      }`}
                    />
                  )}
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search videos..."
                className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400 cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="text-[11px] font-semibold text-slate-400 border-b border-slate-100">
                <th className="py-3 px-2 w-10">#</th>
                <th className="py-3 px-2 w-32">Thumbnail</th>
                <th className="py-3 px-3">Title</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Views</th>
                <th className="py-3 px-3">Likes</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-2 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredVideos.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-10 text-center text-slate-400 font-medium"
                  >
                    No videos match your current filter.
                  </td>
                </tr>
              ) : (
                filteredVideos.map((video, index) => {
                  const isPublished = video.status === 'Published';
                  const isScheduled = video.status === 'Scheduled';

                  return (
                    <tr
                      key={video.id}
                      className="hover:bg-orange-50/20 transition-colors"
                    >
                      <td className="py-3.5 px-2 font-semibold text-slate-700">
                        {index + 1}
                      </td>

                      <td className="py-3.5 px-2">
                        <button
                          type="button"
                          onClick={() => setViewingVideo(video)}
                          className={`relative w-24 h-14 rounded-xl bg-gradient-to-br ${video.gradient} overflow-hidden flex items-center justify-center group shadow-2xs cursor-pointer`}
                        >
                          <span className="w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                            <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                          </span>
                          <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-semibold leading-none">
                            {video.duration}
                          </span>
                        </button>
                      </td>

                      <td className="py-3.5 px-3 max-w-[240px]">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {video.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {video.excerpt}
                        </p>
                        <button
                          type="button"
                          onClick={() => setViewingVideo(video)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-500 hover:text-orange-600 mt-1 cursor-pointer"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>View Details</span>
                        </button>
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-orange-700 border border-orange-200/70">
                          <span>{video.category}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap font-semibold text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                          <span>{video.views}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap font-semibold text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          <ThumbsUp className="w-3.5 h-3.5 text-slate-400" />
                          <span>{video.likes}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {isScheduled ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Scheduled</span>
                          </span>
                        ) : (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(video.id)}
                              aria-label={`Toggle status for ${video.title}`}
                              className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                                isPublished ? 'bg-emerald-500' : 'bg-slate-200'
                              }`}
                            >
                              <span
                                className={`block w-4 h-4 rounded-full bg-white shadow-2xs transition-transform ${
                                  isPublished ? 'translate-x-5' : 'translate-x-0'
                                }`}
                              />
                            </button>
                            <span
                              className={`text-xs font-semibold ${
                                isPublished
                                  ? 'text-emerald-600'
                                  : 'text-slate-500'
                              }`}
                            >
                              {video.status}
                            </span>
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <div className="leading-tight">
                          <p className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>{video.date}</span>
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {video.relativeDate}
                          </p>
                        </div>
                      </td>

                      <td className="py-3.5 px-2 whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setViewingVideo(video)}
                            aria-label={`View ${video.title}`}
                            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditModal(video)}
                            aria-label={`Edit ${video.title}`}
                            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(video.id)}
                            aria-label={`Delete ${video.title}`}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Showing 1 to {filteredVideos.length} of {counts.all} videos
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-lg bg-orange-500 text-white font-bold flex items-center justify-center shadow-2xs cursor-pointer"
            >
              1
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 cursor-pointer"
            >
              2
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 cursor-pointer"
            >
              3
            </button>
            <span className="px-1 text-slate-400">...</span>
            <button
              type="button"
              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 cursor-pointer"
            >
              5
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* View Video Details Modal */}
      {viewingVideo && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-100 max-w-lg w-full overflow-hidden shadow-xl">
            <div
              className={`relative h-44 w-full bg-gradient-to-br ${viewingVideo.gradient} flex items-center justify-center`}
            >
              <span className="w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center shadow-md">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </span>

              <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 text-white text-xs font-semibold">
                {viewingVideo.duration}
              </span>

              <button
                type="button"
                onClick={() => setViewingVideo(null)}
                aria-label="Close video details"
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/45 text-white hover:bg-black/65 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-orange-700 border border-orange-200/70">
                  {viewingVideo.category}
                </span>
                <span className="text-xs text-slate-400">
                  {viewingVideo.date} ({viewingVideo.relativeDate})
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {viewingVideo.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {viewingVideo.excerpt}
                </p>
              </div>

              <div className="flex items-center gap-5 pt-2 border-t border-slate-100 text-xs text-slate-600 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-slate-400" />
                  <span>{viewingVideo.views} Views</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ThumbsUp className="w-4 h-4 text-slate-400" />
                  <span>{viewingVideo.likes} Likes</span>
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = viewingVideo;
                    setViewingVideo(null);
                    openEditModal(target);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Edit Video
                </button>
                <button
                  type="button"
                  onClick={() => setViewingVideo(null)}
                  className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload / Edit Video Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-100 max-w-md w-full p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                {editingVideo ? 'Edit Video' : 'Upload New Video'}
              </h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveVideo} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Video Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g., Cinematic Reel Edit"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) =>
                    setFormData({ ...formData, excerpt: e.target.value })
                  }
                  placeholder="Brief edit details..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-orange-400"
                  >
                    {categories
                      .filter((c) => c !== 'All Categories')
                      .map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) =>
                      setFormData({ ...formData, duration: e.target.value })
                    }
                    placeholder="04:15"
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-orange-400"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold cursor-pointer"
                >
                  {editingVideo ? 'Save Changes' : 'Upload Video'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideosPage;