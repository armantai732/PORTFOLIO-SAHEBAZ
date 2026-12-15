
import React, { useEffect, useMemo, useState } from "react";

import {
  Clapperboard,
  Plus,
  Search,
  Calendar,
  MessageSquare,
  Pencil,
  ExternalLink,
  Trash2,
  X,
  Image as ImageIcon,
  RefreshCw,
} from "lucide-react";
import { createPost, deletePost, getAllPosts, updatePost, updatePostStatus } from "../../api";



const categories = [
  "All Categories",
  "Editing Tips",
  "Cinematic",
  "Wedding",
  "YouTube",
  "Reels",
  "Travel",
];

function PostsPage({ topBar }) {
  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Categories");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [viewingPost, setViewingPost] = useState(null);

  const [formState, setFormState] = useState({
    title: "",
    excerpt: "",
    category: "Editing Tips",
    status: "Published",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState("");

  // ==========================================
  // GET ALL POSTS
  // ==========================================

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllPosts();

      setPosts(response.posts || []);
    } catch (err) {
      setError(err.message || "Unable to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // ==========================================
  // COUNTS
  // ==========================================

  const counts = useMemo(() => {
    return {
      all: posts.length,

      published: posts.filter(
        (post) => post.status === "Published"
      ).length,

      draft: posts.filter(
        (post) => post.status === "Draft"
      ).length,
    };
  }, [posts]);

  // ==========================================
  // FILTER POSTS
  // ==========================================

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesStatus =
        statusFilter === "All" ||
        post.status === statusFilter;

      const matchesCategory =
        selectedCategory === "All Categories" ||
        post.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        post.title?.toLowerCase().includes(query) ||
        post.excerpt?.toLowerCase().includes(query) ||
        post.category?.toLowerCase().includes(query);

      return (
        matchesStatus &&
        matchesCategory &&
        matchesSearch
      );
    });
  }, [
    posts,
    statusFilter,
    selectedCategory,
    searchQuery,
  ]);

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setFormState({
      title: "",
      excerpt: "",
      category: "Editing Tips",
      status: "Published",
      image: null,
    });

    setImagePreview("");
    setEditingPost(null);
  };

  // ==========================================
  // OPEN ADD MODAL
  // ==========================================

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  const openEditModal = (post) => {
    setEditingPost(post);

    setFormState({
      title: post.title || "",
      excerpt: post.excerpt || "",
      category: post.category || "Editing Tips",
      status: post.status || "Draft",
      image: null,
    });

    setImagePreview(post.image || "");
    setIsModalOpen(true);
  };

  // ==========================================
  // IMAGE CHANGE
  // ==========================================

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    setFormState((prev) => ({
      ...prev,
      image: file,
    }));

    setImagePreview(URL.createObjectURL(file));
  };

  // ==========================================
  // CREATE + UPDATE POST
  // ==========================================

  const handleSavePost = async (e) => {
    e.preventDefault();

    if (!formState.title.trim()) {
      alert("Please enter post title.");
      return;
    }

    if (!formState.excerpt.trim()) {
      alert("Please enter post description.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const formData = new FormData();

      formData.append("title", formState.title.trim());
      formData.append("excerpt", formState.excerpt.trim());
      formData.append("category", formState.category);
      formData.append("status", formState.status);

      if (formState.image) {
        formData.append("image", formState.image);
      }

      if (editingPost) {
        await updatePost(editingPost._id, formData);

        alert("Post updated successfully!");
      } else {
        await createPost(formData);

        alert("Post created successfully!");
      }

      setIsModalOpen(false);
      resetForm();

      await fetchPosts();
    } catch (err) {
      alert(err.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // UPDATE POST STATUS
  // ==========================================

  const togglePostStatus = async (post) => {
    const nextStatus =
      post.status === "Published"
        ? "Draft"
        : "Published";

    try {
      await updatePostStatus(post._id, nextStatus);

      setPosts((prev) =>
        prev.map((item) =>
          item._id === post._id
            ? { ...item, status: nextStatus }
            : item
        )
      );

      if (viewingPost?._id === post._id) {
        setViewingPost((prev) => ({
          ...prev,
          status: nextStatus,
        }));
      }
    } catch (err) {
      alert(err.message || "Unable to update status");
    }
  };

  // ==========================================
  // DELETE POST
  // ==========================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
      await deletePost(id);

      setPosts((prev) =>
        prev.filter((post) => post._id !== id)
      );

      if (viewingPost?._id === id) {
        setViewingPost(null);
      }

      alert("Post deleted successfully!");
    } catch (err) {
      alert(err.message || "Unable to delete post");
    }
  };

  // ==========================================
  // DATE FORMAT
  // ==========================================

  const formatDate = (date) => {
    if (!date) return "No date";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ==========================================
  // TABS
  // ==========================================

  const tabs = [
    {
      key: "All",
      label: `All Posts (${counts.all})`,
      dot: null,
    },
    {
      key: "Published",
      label: `Published (${counts.published})`,
      dot: "bg-emerald-500",
    },
    {
      key: "Draft",
      label: `Draft (${counts.draft})`,
      dot: "bg-slate-400",
    },
  ];

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-screen p-4 sm:p-6 space-y-5 overflow-x-hidden">

      {topBar}

      {/* HERO BANNER */}

      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50/90 to-amber-100 border border-orange-100 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-sm shrink-0">
            <Clapperboard className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Posts
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Manage your blog posts and updates
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          Add New Post
        </button>

      </section>

      {/* MAIN CONTENT */}

      <section className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-sm space-y-5">

        {/* FILTERS */}

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">

          <div className="flex flex-wrap items-center gap-2">

            {tabs.map((tab) => {
              const isActive = statusFilter === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? "bg-orange-500 text-white"
                      : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-orange-50"
                  }`}
                >
                  {tab.dot && (
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isActive ? "bg-white" : tab.dot
                      }`}
                    />
                  )}

                  {tab.label}
                </button>
              );
            })}

          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">

            <div className="relative min-w-[220px]">

              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts..."
                className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/30"
              />

            </div>

            <select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value)
              }
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={fetchPosts}
              disabled={loading}
              title="Refresh posts"
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${
                  loading ? "animate-spin" : ""
                }`}
              />
            </button>

          </div>

        </div>

        {/* POSTS LIST */}

        <div className="space-y-3">

          {loading ? (

            <div className="py-12 text-center text-sm text-slate-500">
              Loading posts...
            </div>

          ) : error ? (

            <div className="py-12 text-center">
              <p className="text-sm text-red-500">
                {error}
              </p>

              <button
                onClick={fetchPosts}
                className="mt-3 text-sm font-semibold text-orange-600"
              >
                Try Again
              </button>
            </div>

          ) : filteredPosts.length === 0 ? (

            <div className="py-12 text-center border border-dashed border-slate-200 rounded-2xl">

              <p className="text-sm font-semibold text-slate-700">
                No matching posts found
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Try changing your search or category filter.
              </p>

            </div>

          ) : (

            filteredPosts.map((post) => {
              const isPublished = post.status === "Published";

              return (
                <div
                  key={post._id}
                  className="rounded-2xl border border-slate-100 hover:border-orange-200 bg-white p-3.5 sm:p-4 transition flex flex-col xl:flex-row xl:items-center justify-between gap-4"
                >

                  {/* LEFT DETAILS */}

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">

                    <div className="relative w-full sm:w-36 h-24 sm:h-20 rounded-xl bg-slate-100 shrink-0 overflow-hidden flex items-center justify-center">

                      {post.image ? (

                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />

                      ) : (

                        <ImageIcon className="w-8 h-8 text-slate-300" />

                      )}

                      <span
                        className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white ${
                          isPublished
                            ? "bg-emerald-500"
                            : "bg-slate-600"
                        }`}
                      >
                        {post.status}
                      </span>

                    </div>

                    <div className="min-w-0">

                      <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5 line-clamp-2">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 mt-2">

                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(post.createdAt)}
                        </span>

                        <span className="inline-flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5" />
                          {post.comments?.length || 0} Comments
                        </span>

                      </div>

                    </div>

                  </div>

                  {/* RIGHT ACTIONS */}

                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 xl:shrink-0 pt-2 xl:pt-0 border-t xl:border-t-0 border-slate-100">

                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-orange-700 border border-orange-200/70">
                      {post.category}
                    </span>

                    {/* STATUS TOGGLE */}

                    <button
                      type="button"
                      onClick={() => togglePostStatus(post)}
                      aria-label="Toggle post status"
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                        isPublished
                          ? "bg-orange-500"
                          : "bg-slate-200"
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                          isPublished
                            ? "translate-x-5"
                            : "translate-x-0"
                        }`}
                      />
                    </button>

                    <div className="flex items-center gap-2">

                      <button
                        type="button"
                        onClick={() => openEditModal(post)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => setViewingPost(post)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        View
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(post._id)}
                        className="p-1.5 rounded-lg border border-red-100 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                    </div>

                  </div>

                </div>
              );
            })

          )}

        </div>

        {/* FOOTER */}

        {!loading && !error && (

          <div className="pt-2 flex items-center justify-between text-xs text-slate-500">

            <p>
              Showing {filteredPosts.length} of {posts.length} posts
            </p>

          </div>

        )}

      </section>

      {/* =====================================
          VIEW POST MODAL
      ===================================== */}

      {viewingPost && (

        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl border border-slate-100 max-w-lg w-full overflow-hidden shadow-xl">

            <div className="relative h-48 w-full bg-slate-100 flex items-center justify-center">

              {viewingPost.image ? (

                <img
                  src={viewingPost.image}
                  alt={viewingPost.title}
                  className="w-full h-full object-cover"
                />

              ) : (

                <ImageIcon className="w-12 h-12 text-slate-300" />

              )}

              <span
                className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold text-white ${
                  viewingPost.status === "Published"
                    ? "bg-emerald-500"
                    : "bg-slate-600"
                }`}
              >
                {viewingPost.status}
              </span>

              <button
                type="button"
                onClick={() => setViewingPost(null)}
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/50 text-white"
              >
                <X className="w-4 h-4" />
              </button>

            </div>

            <div className="p-5 space-y-4">

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-orange-700 border border-orange-200">
                  {viewingPost.category}
                </span>

                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(viewingPost.createdAt)}
                </span>

              </div>

              <div>

                <h2 className="text-lg font-bold text-slate-900">
                  {viewingPost.title}
                </h2>

                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {viewingPost.excerpt}
                </p>

              </div>

              <div className="flex items-center gap-5 pt-3 border-t border-slate-100 text-xs text-slate-500">

                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" />
                  {viewingPost.comments?.length || 0} Comments
                </span>

              </div>

              <div className="flex items-center justify-end gap-2 pt-2">

                <button
                  type="button"
                  onClick={() => {
                    const post = viewingPost;

                    setViewingPost(null);
                    openEditModal(post);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit Post
                </button>

                <button
                  type="button"
                  onClick={() => setViewingPost(null)}
                  className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold"
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* =====================================
          ADD / EDIT POST MODAL
      ===================================== */}

      {isModalOpen && (

        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto">

          <div className="bg-white rounded-2xl border border-slate-100 max-w-md w-full p-5 shadow-xl space-y-4 my-auto">

            <div className="flex items-center justify-between">

              <h2 className="text-base font-bold text-slate-900">
                {editingPost ? "Edit Post" : "Add New Post"}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>

            </div>

            <form
              onSubmit={handleSavePost}
              className="space-y-3.5"
            >

              {/* TITLE */}

              <div>

                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Title
                </label>

                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      title: e.target.value,
                    })
                  }
                  placeholder="Enter post title"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
                />

              </div>

              {/* DESCRIPTION */}

              <div>

                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description
                </label>

                <textarea
                  rows={3}
                  required
                  value={formState.excerpt}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      excerpt: e.target.value,
                    })
                  }
                  placeholder="Write post description..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
                />

              </div>

              {/* IMAGE */}

              <div>

                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Post Thumbnail Image
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />

                <p className="text-[11px] text-slate-400 mt-1">
                  JPG, PNG, WEBP or other image formats. Maximum 5 MB.
                </p>

                {imagePreview && (

                  <div className="relative mt-3 w-full h-36 rounded-xl overflow-hidden border border-slate-200">

                    <img
                      src={imagePreview}
                      alt="Post preview"
                      className="w-full h-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setFormState((prev) => ({
                          ...prev,
                          image: null,
                        }));

                        setImagePreview(
                          editingPost?.image || ""
                        );
                      }}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/50 text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>

                  </div>

                )}

              </div>

              {/* CATEGORY + STATUS */}

              <div className="grid grid-cols-2 gap-3">

                <div>

                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>

                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        category: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
                  >
                    {categories
                      .filter((cat) => cat !== "All Categories")
                      .map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                  </select>

                </div>

                <div>

                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status
                  </label>

                  <select
                    value={formState.status}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        status: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex items-center justify-end gap-2 pt-2">

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white text-xs font-semibold"
                >
                  {saving
                    ? "Saving..."
                    : editingPost
                    ? "Save Changes"
                    : "Create Post"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default PostsPage;