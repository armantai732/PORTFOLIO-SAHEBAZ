
import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Video,
  Plus,
  Pencil,
  Trash2,
  Search,
  Mail,
  Phone,
  Calendar,
  Sparkles,
  CheckCircle2,
  X,
  ArrowUpRight,
} from 'lucide-react';

import {
  deleteContactById,
  getAllContacts,
  updateContactStatus,
} from '../../api';

const STORAGE_KEYS = {
  posts: 'sahebaz_editz_dashboard_posts_v1',
  videos: 'sahebaz_editz_dashboard_videos_v1',
};

const initialPosts = [
  {
    id: 1,
    title: 'How I Edit High-Retention Reels in Premiere & After Effects',
    category: 'Editing Tips',
    status: 'Published',
    updatedAt: '09 Dec 2026',
    summary:
      'Breakdown of hook pacing, kinetic typography, and whoosh transitions for short-form creators.',
  },
  {
    id: 2,
    title: 'Warm Golden Hour Color Grading Workflow',
    category: 'Color Grading',
    status: 'Published',
    updatedAt: '04 Dec 2026',
    summary:
      'Steps to balance skin tones while keeping rich amber highlights and clean shadows.',
  },
];

const initialVideos = [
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
];

const getSavedData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const formatContactDate = (contact) => {
  if (contact.date) return contact.date;

  if (contact.createdAt) {
    return new Date(contact.createdAt).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  return 'Date unavailable';
};

const DashboardPage = ({ onBackToHome }) => {
  const [activeTab, setActiveTab] = useState('contacts');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState('');

  // CONTACTS
  const [contacts, setContacts] = useState([]);
  const [contactsLoading, setContactsLoading] = useState(true);
  const [contactsError, setContactsError] = useState('');
  const [updatingContactId, setUpdatingContactId] = useState(null);

  // POSTS
  const [posts, setPosts] = useState(() =>
    getSavedData(STORAGE_KEYS.posts, initialPosts)
  );

  // VIDEOS
  const [videos, setVideos] = useState(() =>
    getSavedData(STORAGE_KEYS.videos, initialVideos)
  );

  // POST FORM
  const [editingPostId, setEditingPostId] = useState(null);
  const [postForm, setPostForm] = useState({
    title: '',
    category: 'Editing Tips',
    status: 'Published',
    summary: '',
  });

  // VIDEO FORM
  const [editingVideoId, setEditingVideoId] = useState(null);
  const [videoForm, setVideoForm] = useState({
    title: '',
    category: 'Reels',
    tag: '4K Grade',
    thumbnail: '',
    videoUrl: '',
  });

  // CONTACT STATUS OPTIONS
  const contactStatuses = [
    'Pending',
    'Processing',
    'Completed',
    'Cancelled',
  ];

  // TOAST
  const showNotice = (msg) => {
    setToast(msg);

    setTimeout(() => {
      setToast('');
    }, 3000);
  };

  // FETCH ALL CONTACTS
  const fetchAllContacts = async () => {
    try {
      setContactsLoading(true);
      setContactsError('');

      const data = await getAllContacts();

      const contactList = Array.isArray(data)
        ? data
        : Array.isArray(data.contacts)
          ? data.contacts
          : Array.isArray(data.data)
            ? data.data
            : [];

      const formattedContacts = contactList.map((contact) => ({
        ...contact,
        id: contact._id || contact.id,
        date: formatContactDate(contact),
        status: contact.status || 'Pending',
      }));

      setContacts(formattedContacts);
    } catch (error) {
      console.error('Contact fetch error:', error);
      setContactsError(error.message || 'Unable to load contacts.');
    } finally {
      setContactsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllContacts();
  }, []);

  // SAVE POSTS
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts));
    } catch {
      // Ignore storage errors
    }
  }, [posts]);

  // SAVE VIDEOS
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.videos, JSON.stringify(videos));
    } catch {
      // Ignore storage errors
    }
  }, [videos]);

  // CONTACT STATUS STYLE
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-300';

      case 'Processing':
        return 'bg-blue-100 text-blue-800 border-blue-300';

      case 'Completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';

      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-300';

      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  // UPDATE CONTACT STATUS IN MONGODB
  const handleStatusChange = async (id, newStatus) => {
    if (!contactStatuses.includes(newStatus)) return;

    if (updatingContactId !== null) return;

    const previousContacts = contacts;

    try {
      setUpdatingContactId(id);

      // Instant UI update
      setContacts((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status: newStatus }
            : item
        )
      );

      // API request to backend
      const response = await updateContactStatus(id, newStatus);

      if (!response || !response.contact) {
        throw new Error('Invalid server response.');
      }

      const updatedContact = response.contact;

      // Sync frontend with MongoDB response
      setContacts((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
              ...item,
              ...updatedContact,
              id: updatedContact._id || updatedContact.id || id,
              date: formatContactDate(updatedContact),
              status: updatedContact.status || newStatus,
            }
            : item
        )
      );

      showNotice(`Contact status updated to ${newStatus}.`);
    } catch (error) {
      // Restore previous status if request fails
      setContacts(previousContacts);

      console.error('Contact status update error:', error);

      showNotice(
        error.message || 'Unable to update contact status.'
      );
    } finally {
      setUpdatingContactId(null);
    }
  };

  // DELETE CONTACT FROM CURRENT VIEW
  const handleDeleteContact = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this contact?"
    );

    if (!confirmDelete) return;

    try {
      await deleteContactById(id);

      setContacts((prev) =>
        prev.filter((contact) => contact._id !== id)
      );

      alert("Contact deleted successfully!");

    } catch (error) {
      console.error("Delete Contact Error:", error);
      alert(error.message);
    }
  };

  // POST ACTIONS
  const resetPostForm = () => {
    setEditingPostId(null);

    setPostForm({
      title: '',
      category: 'Editing Tips',
      status: 'Published',
      summary: '',
    });
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();

    if (!postForm.title.trim() || !postForm.summary.trim()) return;

    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    if (editingPostId !== null) {
      setPosts((prev) =>
        prev.map((post) =>
          post.id === editingPostId
            ? { ...post, ...postForm, updatedAt: today }
            : post
        )
      );

      showNotice('Post updated successfully.');
    } else {
      const newPost = {
        id: Date.now(),
        ...postForm,
        updatedAt: today,
      };

      setPosts((prev) => [newPost, ...prev]);
      showNotice('New post added.');
    }

    resetPostForm();
  };




  const handleEditPost = (post) => {
    setEditingPostId(post.id);

    setPostForm({
      title: post.title,
      category: post.category,
      status: post.status,
      summary: post.summary,
    });

    setActiveTab('posts');
  };

  const handleDeletePost = (id) => {
    setPosts((prev) =>
      prev.filter((post) => post.id !== id)
    );

    if (editingPostId === id) resetPostForm();

    showNotice('Post deleted.');
  };



  // VIDEO ACTIONS
  const resetVideoForm = () => {
    setEditingVideoId(null);

    setVideoForm({
      title: '',
      category: 'Reels',
      tag: '4K Grade',
      thumbnail: '',
      videoUrl: '',
    });
  };

  const handleVideoSubmit = (e) => {
    e.preventDefault();

    if (!videoForm.title.trim()) return;

    const fallbackThumb =
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80';

    const fallbackVideo =
      'https://www.w3schools.com/html/mov_bbb.mp4';

    const payload = {
      title: videoForm.title.trim(),
      category: videoForm.category,
      tag: videoForm.tag.trim() || 'HD Edit',
      thumbnail: videoForm.thumbnail.trim() || fallbackThumb,
      videoUrl: videoForm.videoUrl.trim() || fallbackVideo,
    };

    if (editingVideoId !== null) {
      setVideos((prev) =>
        prev.map((vid) =>
          vid.id === editingVideoId
            ? { ...vid, ...payload }
            : vid
        )
      );

      showNotice('Video updated successfully.');
    } else {
      setVideos((prev) => [
        { id: Date.now(), ...payload },
        ...prev,
      ]);

      showNotice('New video added to portfolio.');
    }

    resetVideoForm();
  };

  const handleEditVideo = (vid) => {
    setEditingVideoId(vid.id);

    setVideoForm({
      title: vid.title,
      category: vid.category,
      tag: vid.tag,
      thumbnail: vid.thumbnail,
      videoUrl: vid.videoUrl,
    });

    setActiveTab('videos');
  };

  const handleDeleteVideo = (id) => {
    setVideos((prev) =>
      prev.filter((vid) => vid.id !== id)
    );

    if (editingVideoId === id) resetVideoForm();

    showNotice('Video deleted.');
  };

  // SEARCH FILTERS
  const q = searchQuery.trim().toLowerCase();

  const filteredContacts = contacts.filter((c) =>
    !q ||
    (c.name || '').toLowerCase().includes(q) ||
    (c.email || '').toLowerCase().includes(q) ||
    (c.message || '').toLowerCase().includes(q) ||
    (c.phone || '').toLowerCase().includes(q)
  );

  const filteredPosts = posts.filter((p) =>
    !q ||
    (p.title || '').toLowerCase().includes(q) ||
    (p.category || '').toLowerCase().includes(q) ||
    (p.summary || '').toLowerCase().includes(q)
  );

  const filteredVideos = videos.filter((v) =>
    !q ||
    (v.title || '').toLowerCase().includes(q) ||
    (v.category || '').toLowerCase().includes(q) ||
    (v.tag || '').toLowerCase().includes(q)
  );



  return (
    <section className="min-h-screen bg-[#FFFDFB] text-gray-900 pb-20">

      {/* HEADER */}
      <div className="relative bg-gradient-to-br from-[#121214] via-[#1B1713] to-[#291B0E] text-white py-12 sm:py-14 border-b border-amber-400/25 overflow-hidden">
        <div className="pointer-events-none absolute -top-16 right-8 w-80 h-80 rounded-full bg-[#FF8800]/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-xs font-extrabold uppercase tracking-wider text-[#FFB800]">
              <Sparkles size={13} />
              <span>Sahebaz Editz &bull; Studio Control</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight flex items-center gap-3">
              <LayoutDashboard className="text-[#FFA800]" size={30} />
              <span>Creator Dashboard</span>
            </h1>

            <p className="text-sm sm:text-base text-amber-100/80 font-medium">
              View contact inquiries, manage blog/feed posts, and update or delete your videos.
            </p>
          </div>

          {onBackToHome && (
            <button
              type="button"
              onClick={onBackToHome}
              className="self-start md:self-center inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-white/10 hover:bg-white/15 border border-amber-400/30 transition-colors"
            >
              <span>View Live Site</span>
              <ArrowUpRight size={16} className="text-[#FFA800]" />
            </button>
          )}
        </div>
      </div>

      {/* DASHBOARD CONTENT */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 -mt-7 relative z-10">

        {/* STAT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

          <div className="rounded-2xl bg-white border border-amber-200/80 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.05)] flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                Contact Inquiries
              </p>
              <p className="mt-1 text-2xl sm:text-3xl font-black text-gray-950">
                {contactsLoading ? '...' : contacts.length}
              </p>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-[#FF7A00]">
              <MessageSquare size={22} />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-amber-200/80 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.05)] flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                Total Posts
              </p>
              <p className="mt-1 text-2xl sm:text-3xl font-black text-gray-950">
                {posts.length}
              </p>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-[#FF7A00]">
              <FileText size={22} />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-amber-200/80 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.05)] flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                Total Videos
              </p>
              <p className="mt-1 text-2xl sm:text-3xl font-black text-gray-950">
                {videos.length}
              </p>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-[#FF7A00]">
              <Video size={22} />
            </div>
          </div>

        </div>

        {/* TOAST */}
        {toast && (
          <div className="mb-6 flex items-center gap-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-bold text-emerald-800 shadow-sm">
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* TABS AND SEARCH */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">

          <div className="flex flex-wrap items-center gap-2.5">

            <button
              type="button"
              onClick={() => setActiveTab('contacts')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeTab === 'contacts'
                  ? 'bg-gradient-to-r from-[#FFA000] to-[#FF7300] text-white shadow-[0_6px_18px_rgba(255,122,0,0.32)]'
                  : 'bg-[#FDF7F0] text-gray-800 border border-amber-200/80 hover:border-[#FF8C00]'
                }`}
            >
              <MessageSquare size={16} />
              <span>Contacts ({contactsLoading ? '...' : contacts.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('posts')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeTab === 'posts'
                  ? 'bg-gradient-to-r from-[#FFA000] to-[#FF7300] text-white shadow-[0_6px_18px_rgba(255,122,0,0.32)]'
                  : 'bg-[#FDF7F0] text-gray-800 border border-amber-200/80 hover:border-[#FF8C00]'
                }`}
            >
              <FileText size={16} />
              <span>Posts ({posts.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('videos')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeTab === 'videos'
                  ? 'bg-gradient-to-r from-[#FFA000] to-[#FF7300] text-white shadow-[0_6px_18px_rgba(255,122,0,0.32)]'
                  : 'bg-[#FDF7F0] text-gray-800 border border-amber-200/80 hover:border-[#FF8C00]'
                }`}
            >
              <Video size={16} />
              <span>My Videos ({videos.length})</span>
            </button>

          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab}...`}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-amber-200/80 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF8C00]"
            />
          </div>
        </div>

        {/* CONTACTS TAB */}
        {activeTab === 'contacts' && (
          <div className="space-y-4">

            {contactsLoading ? (
              <div className="rounded-3xl bg-white border border-amber-200/70 p-10 text-center">
                <p className="text-sm font-semibold text-gray-500">
                  Loading contact inquiries...
                </p>
              </div>
            ) : contactsError ? (
              <div className="rounded-3xl bg-red-50 border border-red-200 p-8 text-center">
                <p className="text-sm font-semibold text-red-700">
                  {contactsError}
                </p>

                <button
                  type="button"
                  onClick={fetchAllContacts}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700"
                >
                  Retry
                </button>
              </div>
            ) : filteredContacts.length === 0 ? (
              <div className="rounded-3xl bg-white border border-amber-200/70 p-10 text-center text-sm font-semibold text-gray-500">
                No contact details found.
              </div>
            ) : (
              filteredContacts.map((person) => (
                <div
                  key={person.id}
                  className="rounded-3xl bg-gradient-to-b from-white to-[#FFF9F2] border border-amber-200/80 p-6 shadow-[0_8px_24px_rgba(0,0,0,0.03)] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="space-y-2.5 max-w-3xl">

                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-black text-gray-950">
                        {person.name}
                      </h3>

                      <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-[#B45309] border border-amber-300/60">
                        {person.source || 'Contact Form'}
                      </span>

                      <span className="inline-flex items-center gap-1 text-xs rounded-full px-2 py-0.5 font-semibold bg-amber-100 text-[#B45309] border border-amber-300/60">
                        <Calendar size={13} className="text-[#FF7A00]" />
                        <span>{person.date}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-gray-700">

                      <a
                        href={`mailto:${person.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#FF7A00]"
                      >
                        <Mail size={15} className="text-[#FF7A00]" />
                        <span>{person.email}</span>
                      </a>

                      {person.phone && (
                        <a
                          href={`tel:${person.phone}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#FF7A00]"
                        >
                          <Phone size={15} className="text-[#FF7A00]" />
                          <span>{person.phone}</span>
                        </a>
                      )}

                    </div>

                    <p className="text-sm sm:text-[15px] text-gray-700 font-medium leading-relaxed pt-1">
                      {person.message}
                    </p>

                  </div>

                  <div className="flex items-center gap-3 shrink-0">

                    {/* DATABASE STATUS UPDATE */}
                    <div className="flex flex-col items-start gap-1">

                      <select
                        value={
                          contactStatuses.includes(person.status)
                            ? person.status
                            : 'Pending'
                        }
                        disabled={updatingContactId === person.id}
                        onChange={(e) =>
                          handleStatusChange(person.id, e.target.value)
                        }
                        className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-200 disabled:opacity-60 disabled:cursor-wait ${getStatusStyle(
                          person.status
                        )}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>

                      {updatingContactId === person.id && (
                        <span className="text-[10px] font-bold text-amber-600">
                          Saving...
                        </span>
                      )}

                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteContact(person.id)}
                      aria-label="Delete inquiry"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                    >
                      <Trash2 size={15} />
                      <span>Delete</span>
                    </button>

                  </div>
                </div>
              ))
            )}

          </div>
        )}

        {/* POSTS TAB */}
        {activeTab === 'posts' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* CREATE / UPDATE POST FORM */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-amber-200/80 p-6 sm:p-7 shadow-[0_10px_28px_rgba(0,0,0,0.04)]">

              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-black text-gray-950">
                  {editingPostId ? 'Update Post' : 'Create New Post'}
                </h2>

                {editingPostId && (
                  <button
                    type="button"
                    onClick={resetPostForm}
                    className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-gray-900"
                  >
                    <X size={14} />
                    <span>Cancel</span>
                  </button>
                )}
              </div>

              <form onSubmit={handlePostSubmit} className="space-y-4">

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Post Title *
                  </label>

                  <input
                    type="text"
                    required
                    value={postForm.title}
                    onChange={(e) =>
                      setPostForm({ ...postForm, title: e.target.value })
                    }
                    placeholder="Enter post headline..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium focus:outline-none focus:border-[#FF8C00] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Category
                    </label>

                    <select
                      value={postForm.category}
                      onChange={(e) =>
                        setPostForm({ ...postForm, category: e.target.value })
                      }
                      className="w-full px-3.5 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-bold focus:outline-none focus:border-[#FF8C00]"
                    >
                      <option value="Editing Tips">Editing Tips</option>
                      <option value="Color Grading">Color Grading</option>
                      <option value="Reels & Shorts">Reels &amp; Shorts</option>
                      <option value="Announcements">Announcements</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Status
                    </label>

                    <select
                      value={postForm.status}
                      onChange={(e) =>
                        setPostForm({ ...postForm, status: e.target.value })
                      }
                      className="w-full px-3.5 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-bold focus:outline-none focus:border-[#FF8C00]"
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>

                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Post Content / Summary *
                  </label>

                  <textarea
                    rows={4}
                    required
                    value={postForm.summary}
                    onChange={(e) =>
                      setPostForm({ ...postForm, summary: e.target.value })
                    }
                    placeholder="Write your post details..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium focus:outline-none focus:border-[#FF8C00] focus:bg-white resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] hover:from-[#FF9100] hover:to-[#E66400] shadow-[0_6px_18px_rgba(255,122,0,0.32)] transition-all"
                >
                  {editingPostId ? <Pencil size={16} /> : <Plus size={18} />}
                  <span>
                    {editingPostId ? 'Save Post Changes' : 'Add Post'}
                  </span>
                </button>

              </form>
            </div>

            {/* POSTS LIST */}
            <div className="lg:col-span-7 space-y-4">

              {filteredPosts.length === 0 ? (
                <div className="rounded-3xl bg-white border border-amber-200/70 p-10 text-center text-sm font-semibold text-gray-500">
                  No posts found. Add your first post on the left.
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-3xl bg-gradient-to-b from-white to-[#FFF9F2] border border-amber-200/80 p-6 shadow-[0_8px_24px_rgba(0,0,0,0.03)]"
                  >

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="flex flex-wrap items-center gap-2">

                        <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-[#B45309]">
                          {post.category}
                        </span>

                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${post.status === 'Published'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-gray-200 text-gray-700'
                            }`}
                        >
                          {post.status}
                        </span>

                      </div>

                      <span className="text-xs font-semibold text-gray-500">
                        Updated: {post.updatedAt}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-gray-950">
                      {post.title}
                    </h3>

                    <p className="mt-1.5 text-sm text-gray-700 font-medium leading-relaxed">
                      {post.summary}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-amber-100 flex items-center justify-end gap-2.5">

                      <button
                        type="button"
                        onClick={() => handleEditPost(post)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-gray-900 bg-amber-100/80 hover:bg-amber-200/80 transition-colors"
                      >
                        <Pencil size={14} />
                        <span>Update</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>

                    </div>
                  </div>
                ))
              )}

            </div>
          </div>
        )}

        {/* VIDEOS TAB */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* ADD / UPDATE VIDEO FORM */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-amber-200/80 p-6 sm:p-7 shadow-[0_10px_28px_rgba(0,0,0,0.04)]">

              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-black text-gray-950">
                  {editingVideoId ? 'Update Video' : 'Add New Video'}
                </h2>

                {editingVideoId && (
                  <button
                    type="button"
                    onClick={resetVideoForm}
                    className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-gray-900"
                  >
                    <X size={14} />
                    <span>Cancel</span>
                  </button>
                )}
              </div>

              <form onSubmit={handleVideoSubmit} className="space-y-4">

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Video Title *
                  </label>

                  <input
                    type="text"
                    required
                    value={videoForm.title}
                    onChange={(e) =>
                      setVideoForm({ ...videoForm, title: e.target.value })
                    }
                    placeholder="e.g., Cinematic Reel Edit"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium focus:outline-none focus:border-[#FF8C00] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Category
                    </label>

                    <select
                      value={videoForm.category}
                      onChange={(e) =>
                        setVideoForm({ ...videoForm, category: e.target.value })
                      }
                      className="w-full px-3.5 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-bold focus:outline-none focus:border-[#FF8C00]"
                    >
                      <option value="Reels">Reels</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Cinematic">Cinematic</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Style Tag
                    </label>

                    <input
                      type="text"
                      value={videoForm.tag}
                      onChange={(e) =>
                        setVideoForm({ ...videoForm, tag: e.target.value })
                      }
                      placeholder="4K Grade"
                      className="w-full px-3.5 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium focus:outline-none focus:border-[#FF8C00]"
                    />
                  </div>

                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Thumbnail Image URL
                  </label>

                  <input
                    type="url"
                    value={videoForm.thumbnail}
                    onChange={(e) =>
                      setVideoForm({ ...videoForm, thumbnail: e.target.value })
                    }
                    placeholder="https://..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium focus:outline-none focus:border-[#FF8C00] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Video File / Stream URL
                  </label>

                  <input
                    type="url"
                    value={videoForm.videoUrl}
                    onChange={(e) =>
                      setVideoForm({ ...videoForm, videoUrl: e.target.value })
                    }
                    placeholder="https://.../video.mp4"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium focus:outline-none focus:border-[#FF8C00] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] hover:from-[#FF9100] hover:to-[#E66400] shadow-[0_6px_18px_rgba(255,122,0,0.32)] transition-all"
                >
                  {editingVideoId ? <Pencil size={16} /> : <Plus size={18} />}
                  <span>
                    {editingVideoId ? 'Save Video Changes' : 'Add Video'}
                  </span>
                </button>

              </form>
            </div>

            {/* VIDEOS GRID */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">

              {filteredVideos.length === 0 ? (
                <div className="sm:col-span-2 rounded-3xl bg-white border border-amber-200/70 p-10 text-center text-sm font-semibold text-gray-500">
                  No videos found. Add your first video on the left.
                </div>
              ) : (
                filteredVideos.map((vid) => (
                  <div
                    key={vid.id}
                    className="rounded-3xl bg-white border border-amber-200/80 overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between"
                  >

                    <div>
                      <div className="relative h-40 bg-gray-900 overflow-hidden">

                        <img
                          src={vid.thumbnail}
                          alt={vid.title}
                          className="w-full h-full object-cover"
                        />

                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-bold bg-black/65 text-white">
                          {vid.category}
                        </span>

                        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/90 text-gray-950">
                          {vid.tag}
                        </span>

                      </div>

                      <div className="p-4">
                        <h3 className="text-base font-extrabold text-gray-950">
                          {vid.title}
                        </h3>

                        <p className="mt-1 text-xs font-medium text-gray-500 truncate">
                          {vid.videoUrl}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-2 flex items-center justify-end gap-2">

                      <button
                        type="button"
                        onClick={() => handleEditVideo(vid)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-gray-900 bg-amber-100/80 hover:bg-amber-200/80 transition-colors"
                      >
                        <Pencil size={13} />
                        <span>Update</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteVideo(vid.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>

                    </div>
                  </div>
                ))
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default DashboardPage;