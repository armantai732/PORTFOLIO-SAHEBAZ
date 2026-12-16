
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Clapperboard,
  Plus,
  Search,
  Video,
  Pencil,
  Trash2,
  X,
  Play,
  ExternalLink,
  Upload,
  FileVideo,
} from "lucide-react";

import {
  API_ORIGIN,
  createVideo,
  deleteVideo,
  getAllVideos,
  updateVideo,
  updateVideoStatus,
} from "../../api";

const categories = [
  "Wedding",
  "Travel",
  "Cinematic",
  "Reels",
  "Others",
];

const getVideoUrl = (video) => {
  if (!video) return "";
  if (video.startsWith("http://") || video.startsWith("https://")) {
    return video;
  }
  return `${API_ORIGIN}/${video.replace(/^\/+/, "")}`;
};

function VideosPage({ topBar }) {
  const [videos, setVideos] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Categories");

  const [editingVideo, setEditingVideo] = useState(null);
  const [viewingVideo, setViewingVideo] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  // Selected video file
  const [videoFile, setVideoFile] = useState(null);
  const videoInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "Wedding",
    status: "Published",
  });

  // ==========================================
  // GET ALL VIDEOS
  // ==========================================

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllVideos();

      setVideos(response.data || []);
    } catch (err) {
      console.error("Fetch Videos Error:", err);
      setError(err.message || "Failed to fetch videos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // ==========================================
  // VIDEO COUNTS
  // ==========================================

  const counts = useMemo(() => {
    return {
      all: videos.length,
      published: videos.filter(
        (video) => video.status === "Published"
      ).length,
      draft: videos.filter(
        (video) => video.status === "Draft"
      ).length,
    };
  }, [videos]);

  // ==========================================
  // SEARCH AND FILTER
  // ==========================================

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const matchesStatus =
        statusFilter === "All" ||
        video.status === statusFilter;

      const matchesCategory =
        selectedCategory === "All Categories" ||
        video.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        video.title?.toLowerCase().includes(query) ||
        video.category?.toLowerCase().includes(query);

      return (
        matchesStatus &&
        matchesCategory &&
        matchesSearch
      );
    });
  }, [
    videos,
    statusFilter,
    selectedCategory,
    searchQuery,
  ]);

  // ==========================================
  // OPEN CREATE MODAL
  // ==========================================

  const openUploadModal = () => {
    setEditingVideo(null);
    setVideoFile(null);

    setFormData({
      title: "",
      category: "Wedding",
      status: "Published",
    });

    setFormError("");
    if (videoInputRef.current) videoInputRef.current.value = "";
    setIsFormOpen(true);
  };

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  const openEditModal = (video) => {
    setEditingVideo(video);
    setVideoFile(null);

    setFormData({
      title: video.title || "",
      category: video.category || "Wedding",
      status: video.status || "Published",
    });

    setFormError("");
    if (videoInputRef.current) videoInputRef.current.value = "";
    setIsFormOpen(true);
  };

  // ==========================================
  // SELECT VIDEO FILE
  // ==========================================

  const handleVideoFile = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const isVideoFile =
      file.type.startsWith("video/") ||
      /\.(mp4|mov|webm|mkv|avi|m4v|3gp)$/i.test(file.name || "");

    if (!isVideoFile) {
      setFormError("Please select a valid video file.");
      setVideoFile(null);
      e.target.value = "";
      return;
    }

    setFormError("");
    setVideoFile(file);
  };

  // ==========================================
  // CREATE / UPDATE VIDEO
  // ==========================================

  const handleSaveVideo = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setFormError("Please enter video title.");
      return;
    }

    if (!editingVideo && !videoFile) {
      setFormError("Please select a video file.");
      return;
    }

    try {
      setSaving(true);
      setFormError("");

      const data = new FormData();

      data.append("title", formData.title.trim());
      data.append("category", formData.category);
      data.append("status", formData.status);

      if (videoFile) {
        data.append("video", videoFile);
      }

      if (editingVideo) {
        await updateVideo(editingVideo._id, data);
      } else {
        await createVideo(data);
      }

      setIsFormOpen(false);
      setEditingVideo(null);
      setVideoFile(null);
      if (videoInputRef.current) videoInputRef.current.value = "";

      await fetchVideos();
    } catch (err) {
      console.error("Save Video Error:", err);
      setFormError(err.message || "Unable to save video.");
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // UPDATE VIDEO STATUS
  // ==========================================

  const handleToggleStatus = async (video) => {
    try {
      setError("");

      const nextStatus =
        video.status === "Published"
          ? "Draft"
          : "Published";

      await updateVideoStatus(video._id, nextStatus);

      setVideos((prev) =>
        prev.map((item) =>
          item._id === video._id
            ? { ...item, status: nextStatus }
            : item
        )
      );
    } catch (err) {
      console.error("Update Status Error:", err);
      setError(err.message || "Unable to update status.");
    }
  };

  // ==========================================
  // DELETE VIDEO
  // ==========================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this video?"
    );

    if (!confirmDelete) return;

    try {
      setError("");

      await deleteVideo(id);

      setVideos((prev) =>
        prev.filter((video) => video._id !== id)
      );

      if (viewingVideo?._id === id) {
        setViewingVideo(null);
      }
    } catch (err) {
      console.error("Delete Video Error:", err);
      setError(err.message || "Unable to delete video.");
    }
  };

  // ==========================================
  // STATUS TABS
  // ==========================================

  const statusTabs = [
    {
      key: "All",
      label: `All Videos (${counts.all})`,
    },
    {
      key: "Published",
      label: `Published (${counts.published})`,
    },
    {
      key: "Draft",
      label: `Draft (${counts.draft})`,
    },
  ];

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-screen p-4 sm:p-6 space-y-5 overflow-x-hidden">

      {topBar}

      {/* HEADER */}

      <section className="rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100 border border-orange-100 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center">
            <Clapperboard className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Videos
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Manage your video portfolio
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openUploadModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          Upload Video
        </button>

      </section>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="flex items-center justify-between gap-3 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* VIDEO COUNTS */}

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-500 flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>

            <div>
              <p className="text-2xl font-bold text-slate-900">
                {counts.all}
              </p>
              <p className="text-xs text-slate-500">
                Total Videos
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>

            <div>
              <p className="text-2xl font-bold text-slate-900">
                {counts.published}
              </p>
              <p className="text-xs text-slate-500">
                Published Videos
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>

            <div>
              <p className="text-2xl font-bold text-slate-900">
                {counts.draft}
              </p>
              <p className="text-xs text-slate-500">
                Draft Videos
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* VIDEO TABLE */}

      <section className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 space-y-5">

        {/* FILTERS */}

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">

          <div className="flex flex-wrap items-center gap-2">

            {statusTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  statusFilter === tab.key
                    ? "bg-orange-500 text-white"
                    : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-orange-50"
                }`}
              >
                {tab.label}
              </button>
            ))}

          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">

            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                placeholder="Search videos..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value)
              }
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:border-orange-400"
            >
              <option value="All Categories">
                All Categories
              </option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

          </div>

        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full text-left border-collapse min-w-[700px]">

            <thead>
              <tr className="text-xs font-semibold text-slate-400 border-b border-slate-100">
                <th className="py-3 px-3">#</th>
                <th className="py-3 px-3">Video Title</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Video</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">

              {loading ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-400">
                    Loading videos...
                  </td>
                </tr>
              ) : filteredVideos.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-400">
                    No videos found.
                  </td>
                </tr>
              ) : (
                filteredVideos.map((video, index) => {
                  const isPublished =
                    video.status === "Published";

                  return (
                    <tr
                      key={video._id}
                      className="hover:bg-orange-50/30 transition"
                    >

                      <td className="py-4 px-3 font-semibold text-slate-600">
                        {index + 1}
                      </td>

                      <td className="py-4 px-3">
                        <p className="font-bold text-slate-900">
                          {video.title}
                        </p>
                      </td>

                      <td className="py-4 px-3">
                        <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-100 text-xs font-semibold">
                          {video.category}
                        </span>
                      </td>

                      <td className="py-4 px-3">
                        <button
                          type="button"
                          onClick={() => setViewingVideo(video)}
                          className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-semibold text-xs"
                        >
                          <Play className="w-3.5 h-3.5" />
                          View Video
                        </button>
                      </td>

                      <td className="py-4 px-3">
                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            onClick={() => handleToggleStatus(video)}
                            aria-label="Change video status"
                            className={`w-10 h-5 rounded-full p-0.5 transition ${
                              isPublished
                                ? "bg-emerald-500"
                                : "bg-slate-300"
                            }`}
                          >
                            <span
                              className={`block w-4 h-4 rounded-full bg-white transition ${
                                isPublished
                                  ? "translate-x-5"
                                  : "translate-x-0"
                              }`}
                            />
                          </button>

                          <span
                            className={`text-xs font-semibold ${
                              isPublished
                                ? "text-emerald-600"
                                : "text-slate-500"
                            }`}
                          >
                            {video.status}
                          </span>

                        </div>
                      </td>

                      <td className="py-4 px-3">
                        <div className="flex items-center justify-end gap-2">

                          <button
                            type="button"
                            onClick={() => openEditModal(video)}
                            title="Edit Video"
                            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(video._id)}
                            title="Delete Video"
                            className="p-2 rounded-lg text-red-500 hover:bg-red-50"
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

      </section>

      {/* VIEW VIDEO MODAL */}

      {viewingVideo && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl max-w-2xl w-full p-5 space-y-4">

            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg text-slate-900">
                {viewingVideo.title}
              </h2>

              <button
                type="button"
                onClick={() => setViewingVideo(null)}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-black rounded-xl overflow-hidden">
              <video
                src={getVideoUrl(viewingVideo.video)}
                controls
                playsInline
                className="w-full h-full"
              >
                Your browser does not support video playback.
              </video>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">
                {viewingVideo.category}
              </span>

              <a
                href={getVideoUrl(viewingVideo.video)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm text-orange-600 font-semibold"
              >
                Open Video
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      )}

      {/* CREATE / EDIT MODAL */}

      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-5 max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between">

              <h2 className="text-lg font-bold text-slate-900">
                {editingVideo ? "Edit Video" : "Upload New Video"}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setIsFormOpen(false);
                  setVideoFile(null);
                  setFormError("");
                  if (videoInputRef.current) videoInputRef.current.value = "";
                }}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>

            </div>

            <form
              onSubmit={handleSaveVideo}
              className="space-y-4"
            >

              {/* TITLE */}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Video Title
                </label>

                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value,
                    })
                  }
                  placeholder="Enter video title"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
                />
              </div>

              {/* CATEGORY */}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Category
                </label>

                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* VIDEO FILE UPLOAD */}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Select Video
                </label>

                <label className="flex flex-col items-center justify-center gap-2 w-full border-2 border-dashed border-orange-200 bg-orange-50/50 hover:bg-orange-50 rounded-xl p-5 cursor-pointer transition">

                  <div className="w-11 h-11 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center">
                    <Upload className="w-5 h-5" />
                  </div>

                  <span className="text-sm font-semibold text-slate-700">
                    Choose video from device
                  </span>

                  <span className="text-xs text-slate-400">
                    Select a video from your laptop or mobile
                  </span>

                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*,.mp4,.mov,.webm,.mkv,.avi,.m4v"
                    onChange={handleVideoFile}
                    className="hidden"
                  />

                </label>

                {videoFile && (
                  <div className="mt-3 flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-xl p-3">

                    <FileVideo className="w-5 h-5 text-emerald-600 shrink-0" />

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-emerald-700 truncate">
                        {videoFile.name}
                      </p>

                      <p className="text-xs text-emerald-600">
                        {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setVideoFile(null);
                        if (videoInputRef.current) videoInputRef.current.value = "";
                      }}
                      className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-700"
                      title="Remove selected video"
                    >
                      <X className="w-4 h-4" />
                    </button>

                  </div>
                )}

                {editingVideo && !videoFile && (
                  <p className="text-xs text-slate-500 mt-2">
                    Current video is saved. Select another file only if you want to replace it.
                  </p>
                )}
              </div>

              {/* STATUS */}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Status
                </label>

                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>

              {/* FORM ERROR */}

              {formError && (
                <p className="text-xs text-red-500">
                  {formError}
                </p>
              )}

              {/* BUTTONS */}

              <div className="flex items-center justify-end gap-2 pt-2">

                <button
                  type="button"
                  onClick={() => {
                    setIsFormOpen(false);
                    setVideoFile(null);
                    setFormError("");
                    if (videoInputRef.current) videoInputRef.current.value = "";
                  }}
                  disabled={saving}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold"
                >
                  {saving ? (
                    "Uploading..."
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      {editingVideo ? "Save Changes" : "Upload Video"}
                    </>
                  )}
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