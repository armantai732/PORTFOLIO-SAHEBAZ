import React, { useMemo, useState } from 'react';
import {
  Mail,
  MessageSquare,
  CheckCircle2,
  Clock,
  Search,
  Trash2,
  Eye,
  Forward,
  ChevronLeft,
  ChevronRight,
  Info,
  X,
  Phone,
  Calendar,
  Send,
  Check,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';

const initialContacts = [
  {
    id: 1,
    initials: 'RS',
    name: 'Riya Sharma',
    email: 'riya@gmail.com',
    phone: '+91 98765 43210',
    subject: 'Video Editing Service',
    shortMessage: 'Hi, I want a cinematic wedding video edit...',
    fullMessage:
      'Hi, I want a cinematic wedding video edit for my special day. Please share details and pricing.',
    date: 'Dec 14, 2025',
    time: '10:45 AM',
    timeBucket: 'This Week',
    status: 'New',
    avatarBg: 'bg-sky-500 text-white',
  },
  {
    id: 2,
    initials: 'AP',
    name: 'Amit Patel',
    email: 'amit@gmail.com',
    phone: '+91 98250 11223',
    subject: 'Collaboration',
    shortMessage: 'Can we work together on a YouTube project?',
    fullMessage:
      'Can we work together on a YouTube project? Looking for a long-term video editor for weekly vlogs.',
    date: 'Dec 13, 2025',
    time: '05:32 PM',
    timeBucket: 'This Week',
    status: 'Read',
    avatarBg: 'bg-orange-500 text-white',
  },
  {
    id: 3,
    initials: 'NK',
    name: 'Neha Singh',
    email: 'neha@gmail.com',
    phone: '+91 97123 88990',
    subject: 'Pricing',
    shortMessage: 'What is your pricing for video editing?',
    fullMessage:
      'What is your pricing for video editing? I need 4 Instagram reels and 1 YouTube highlight every month.',
    date: 'Dec 12, 2025',
    time: '02:20 PM',
    timeBucket: 'This Week',
    status: 'Pending',
    avatarBg: 'bg-emerald-500 text-white',
  },
  {
    id: 4,
    initials: 'VK',
    name: 'Vikash Kumar',
    email: 'vikash@gmail.com',
    phone: '+91 99098 44556',
    subject: 'Portfolio',
    shortMessage: 'Please share your portfolio link...',
    fullMessage:
      'Please share your portfolio link for corporate event edits and color grading samples.',
    date: 'Dec 11, 2025',
    time: '11:15 AM',
    timeBucket: 'This Month',
    status: 'Resolved',
    avatarBg: 'bg-purple-600 text-white',
  },
  {
    id: 5,
    initials: 'SM',
    name: 'Suresh Mehta',
    email: 'suresh@gmail.com',
    phone: '+91 98980 77665',
    subject: 'Editing Request',
    shortMessage: 'Need a reels edit for my business...',
    fullMessage:
      'Need a reels edit for my business launch next week with dynamic captions and sound effects.',
    date: 'Dec 10, 2025',
    time: '06:40 PM',
    timeBucket: 'This Month',
    status: 'Read',
    avatarBg: 'bg-emerald-600 text-white',
  },
  {
    id: 6,
    initials: 'DP',
    name: 'Deepak Prajapati',
    email: 'deepak@gmail.com',
    phone: '+91 96012 33445',
    subject: 'Other',
    shortMessage: 'Nice website! ❤️',
    fullMessage:
      'Nice website! Really loved your cinematic transitions and clean portfolio presentation.',
    date: 'Dec 9, 2025',
    time: '09:25 AM',
    timeBucket: 'This Month',
    status: 'Resolved',
    avatarBg: 'bg-teal-600 text-white',
  },
];

const summaryCards = [
  {
    id: 'total-contacts',
    value: '124',
    label: 'Total Contacts',
    growth: '↑ +12%',
    growthColor: 'text-emerald-600',
    icon: Mail,
    iconWrap: 'bg-amber-100 text-orange-500',
    stroke: '#f97316',
    fill: '#ffedd5',
    series: [30, 42, 36, 54, 48, 70, 66],
  },
  {
    id: 'new-messages',
    value: '98',
    label: 'New Messages',
    growth: '↑ +8%',
    growthColor: 'text-emerald-600',
    icon: MessageSquare,
    iconWrap: 'bg-sky-100 text-blue-600',
    stroke: '#3b82f6',
    fill: '#dbeafe',
    series: [24, 34, 44, 40, 58, 62, 76],
  },
  {
    id: 'resolved',
    value: '26',
    label: 'Resolved',
    growth: '↑ +5%',
    growthColor: 'text-emerald-600',
    icon: CheckCircle2,
    iconWrap: 'bg-emerald-100 text-emerald-600',
    stroke: '#10b981',
    fill: '#d1fae5',
    series: [22, 28, 35, 42, 50, 56, 68],
  },
  {
    id: 'pending',
    value: '12',
    label: 'Pending',
    growth: '↑ +3%',
    growthColor: 'text-emerald-600',
    icon: Clock,
    iconWrap: 'bg-purple-100 text-purple-600',
    stroke: '#9333ea',
    fill: '#f3e8ff',
    series: [26, 30, 28, 38, 42, 46, 58],
  },
];

function ContactsPage({ topBar }) {
  const [contacts, setContacts] = useState(initialContacts);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [timeFilter, setTimeFilter] = useState('All Time');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeContactId, setActiveContactId] = useState(1);
  const [replyTarget, setReplyTarget] = useState(null);
  const [replyText, setReplyText] = useState('');

  const filteredContacts = useMemo(() => {
    return contacts.filter((item) => {
      const matchesStatus =
        statusFilter === 'All Status' || item.status === statusFilter;
      const matchesTime =
        timeFilter === 'All Time' || item.timeBucket === timeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.shortMessage.toLowerCase().includes(q);

      return matchesStatus && matchesTime && matchesSearch;
    });
  }, [contacts, searchQuery, statusFilter, timeFilter]);

  const activeContact = useMemo(
    () => contacts.find((c) => c.id === activeContactId) || null,
    [contacts, activeContactId]
  );

  const allVisibleSelected =
    filteredContacts.length > 0 &&
    filteredContacts.every((c) => selectedIds.includes(c.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) =>
        prev.filter((id) => !filteredContacts.some((c) => c.id === id))
      );
    } else {
      const visibleIds = filteredContacts.map((c) => c.id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    setContacts((prev) => prev.filter((c) => !selectedIds.includes(c.id)));
    if (selectedIds.includes(activeContactId)) {
      setActiveContactId(null);
    }
    setSelectedIds([]);
  };

  const handleDeleteSingle = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    if (activeContactId === id) {
      setActiveContactId(null);
    }
  };

  const handleMarkAsRead = (id) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'Read' } : c))
    );
  };

  const openReplyModal = (contact) => {
    setReplyTarget(contact);
    setReplyText('');
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyTarget || !replyText.trim()) return;
    setContacts((prev) =>
      prev.map((c) =>
        c.id === replyTarget.id ? { ...c, status: 'Resolved' } : c
      )
    );
    setReplyTarget(null);
    setReplyText('');
  };

  const renderStatusPill = (status) => {
    if (status === 'New') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>New</span>
        </span>
      );
    }
    if (status === 'Read') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-600 border border-sky-200/80">
          <span className="w-2 h-2 rounded-full bg-sky-500" />
          <span>Read</span>
        </span>
      );
    }
    if (status === 'Pending') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-orange-600 border border-amber-200/80">
          <span className="w-2 h-2 rounded-full bg-orange-500" />
          <span>Pending</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
        <span className="w-2 h-2 rounded-full bg-emerald-600" />
        <span>Resolved</span>
      </span>
    );
  };

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-screen p-4 sm:p-6 space-y-5 overflow-x-hidden">
      {topBar}

      {/* Top Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50/90 to-amber-100 border border-orange-100 p-5 sm:p-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 z-10">
          <div className="w-12 h-12 rounded-2xl bg-white/90 border border-orange-200/70 text-orange-500 flex items-center justify-center shadow-2xs shrink-0">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Contacts
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Manage contact messages and inquiries
            </p>
          </div>
        </div>
      </section>

      {/* Top 4 Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          const spark = card.series.map((val, idx) => ({ idx, val }));

          return (
            <div
              key={card.id}
              className="bg-white rounded-2xl border border-slate-100 p-4 shadow-2xs flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconWrap}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xl font-bold text-slate-900 leading-tight">
                    {card.value}
                  </p>
                  <p className="text-xs text-slate-500">{card.label}</p>
                  <p
                    className={`text-[11px] font-semibold mt-0.5 ${card.growthColor}`}
                  >
                    {card.growth}
                  </p>
                </div>
              </div>

              <div className="w-24 h-12 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={spark}>
                    <Area
                      type="monotone"
                      dataKey="val"
                      stroke={card.stroke}
                      strokeWidth={2}
                      fill={card.fill}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main Split Area: Left Table + Right Contact Details Drawer */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Left Table Panel */}
        <div
          className={`${
            activeContact ? 'xl:col-span-9' : 'xl:col-span-12'
          } bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-2xs space-y-5`}
        >
          {/* Search & Filters Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, email or subject..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400 cursor-pointer"
              >
                <option value="All Status">All Status</option>
                <option value="New">New</option>
                <option value="Read">Read</option>
                <option value="Pending">Pending</option>
                <option value="Resolved">Resolved</option>
              </select>

              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400 cursor-pointer"
              >
                <option value="All Time">All Time</option>
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
              </select>

              <button
                type="button"
                onClick={handleDeleteSelected}
                disabled={selectedIds.length === 0}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold shadow-2xs transition ${
                  selectedIds.length > 0
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 cursor-pointer'
                    : 'bg-orange-400/80 cursor-not-allowed'
                }`}
              >
                <Trash2 className="w-4 h-4" />
                <span>
                  Delete Selected
                  {selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
                </span>
              </button>
            </div>
          </div>

          {/* Contacts Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="text-[11px] font-semibold text-slate-400 border-b border-slate-100">
                  <th className="py-3 px-2 w-9">
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={toggleSelectAll}
                      aria-label="Select all contacts"
                      className="w-4 h-4 rounded border-slate-300 text-orange-500 focus:ring-orange-400 cursor-pointer"
                    />
                  </th>
                  <th className="py-3 px-1.5 w-8">#</th>
                  <th className="py-3 px-2.5">Name</th>
                  <th className="py-3 px-2.5">Email</th>
                  <th className="py-3 px-2.5">Subject</th>
                  <th className="py-3 px-2.5">Message</th>
                  <th className="py-3 px-2.5">Date</th>
                  <th className="py-3 px-2.5">Status</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredContacts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="py-10 text-center text-slate-400 font-medium"
                    >
                      No contact inquiries found.
                    </td>
                  </tr>
                ) : (
                  filteredContacts.map((contact, index) => {
                    const isSelectedRow = activeContactId === contact.id;
                    const isChecked = selectedIds.includes(contact.id);

                    return (
                      <tr
                        key={contact.id}
                        onClick={() => setActiveContactId(contact.id)}
                        className={`transition-colors cursor-pointer ${
                          isSelectedRow
                            ? 'bg-orange-50/45'
                            : 'hover:bg-slate-50/80'
                        }`}
                      >
                        <td
                          className="py-3.5 px-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleSelectRow(contact.id)}
                            aria-label={`Select ${contact.name}`}
                            className="w-4 h-4 rounded border-slate-300 text-orange-500 focus:ring-orange-400 cursor-pointer"
                          />
                        </td>

                        <td className="py-3.5 px-1.5 font-semibold text-slate-700">
                          {index + 1}
                        </td>

                        <td className="py-3.5 px-2.5 whitespace-nowrap">
                          <div className="inline-flex items-center gap-2.5">
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${contact.avatarBg}`}
                            >
                              {contact.initials}
                            </span>
                            <span className="font-bold text-slate-900">
                              {contact.name}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-2.5 text-slate-600 whitespace-nowrap">
                          {contact.email}
                        </td>

                        <td className="py-3.5 px-2.5 font-medium text-slate-800 max-w-[130px]">
                          {contact.subject}
                        </td>

                        <td className="py-3.5 px-2.5 text-slate-600 max-w-[180px]">
                          <p className="line-clamp-2 leading-snug">
                            {contact.shortMessage}
                          </p>
                        </td>

                        <td className="py-3.5 px-2.5 whitespace-nowrap">
                          <div className="leading-tight">
                            <p className="font-medium text-slate-800">
                              {contact.date}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {contact.time}
                            </p>
                          </div>
                        </td>

                        <td className="py-3.5 px-2.5 whitespace-nowrap">
                          {renderStatusPill(contact.status)}
                        </td>

                        <td
                          className="py-3.5 px-2 whitespace-nowrap text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setActiveContactId(contact.id)}
                              aria-label={`View message from ${contact.name}`}
                              className="p-1.5 rounded-lg bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => openReplyModal(contact)}
                              aria-label={`Reply to ${contact.name}`}
                              className="p-1.5 rounded-lg bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 transition cursor-pointer"
                            >
                              <Forward className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteSingle(contact.id)}
                              aria-label={`Delete message from ${contact.name}`}
                              className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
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
            <p>Showing 1 to {filteredContacts.length} of 124 contacts</p>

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
                21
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
        </div>

        {/* Right Side Contact Details Panel */}
        {activeContact && (
          <aside className="xl:col-span-3 bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center">
                  <Info className="w-3.5 h-3.5" />
                </span>
                <h2 className="text-sm font-bold text-slate-900">
                  Contact Details
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveContactId(null)}
                aria-label="Close contact details"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center space-y-1.5 pt-1">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-200 border-4 border-amber-100 flex items-center justify-center text-base font-bold text-slate-700">
                {activeContact.initials}
              </div>
              <h3 className="text-base font-bold text-slate-900 pt-1">
                {activeContact.name}
              </h3>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700">
                {activeContact.status === 'New'
                  ? 'New Message'
                  : activeContact.status}
              </span>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{activeContact.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>{activeContact.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>
                  {activeContact.date} • {activeContact.time}
                </span>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <p className="text-[11px] font-semibold text-slate-400">
                Subject
              </p>
              <p className="text-xs font-bold text-slate-900">
                {activeContact.subject}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-400">
                Message
              </p>
              <div className="rounded-xl bg-amber-50/70 border border-orange-100/80 p-3 text-xs text-slate-700 leading-relaxed">
                {activeContact.fullMessage}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => openReplyModal(activeContact)}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-semibold shadow-2xs transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Reply</span>
              </button>

              <button
                type="button"
                onClick={() => handleMarkAsRead(activeContact.id)}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 transition cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Mark as Read</span>
              </button>
            </div>
          </aside>
        )}
      </section>

      {/* Reply Modal */}
      {replyTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-100 max-w-md w-full p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Reply to {replyTarget.name}
                </h2>
                <p className="text-xs text-slate-400">{replyTarget.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendReply} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Reply
                </label>
                <textarea
                  rows={4}
                  required
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Hi ${replyTarget.name}, thank you for reaching out...`}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReplyTarget(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Reply</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactsPage;