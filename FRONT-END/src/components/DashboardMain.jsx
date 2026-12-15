import React, { useState } from 'react';
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Video,
  Users,
  Mail,
  Star,
  BarChart3,
  Play,
  Eye,
  Zap,
  FilePlus2,
  UploadCloud,
  UserCog,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import PostsPage from './PostsPage';
import VideosPage from './VideosPage';
import UsersPage from './UsersPage';
import ContactsPage from './ContactsPage';

const kpiCards = [
  {
    id: 'videos',
    title: 'Total Videos',
    value: '124',
    badge: '↗ 42%',
    growth: '↑ +12%',
    growthColor: 'text-emerald-600',
    icon: Video,
    iconBg: 'bg-orange-100 text-orange-500',
    strokeColor: '#f97316',
    fillColor: '#ffedd5',
    sparkline: [30, 42, 36, 55, 48, 72, 68],
  },
  {
    id: 'visitors',
    title: 'Total Visitors',
    value: '2.5K',
    badge: null,
    growth: '↑ +18%',
    growthColor: 'text-emerald-600',
    icon: Users,
    iconBg: 'bg-blue-100 text-blue-600',
    strokeColor: '#3b82f6',
    fillColor: '#dbeafe',
    sparkline: [25, 38, 52, 46, 65, 60, 82],
  },
  {
    id: 'contacts',
    title: 'Total Contacts',
    value: '278',
    badge: null,
    growth: '↑ +10%',
    growthColor: 'text-violet-600',
    icon: Mail,
    iconBg: 'bg-purple-100 text-purple-600',
    strokeColor: '#8b5cf6',
    fillColor: '#ede9fe',
    sparkline: [20, 32, 28, 44, 50, 47, 64],
  },
  {
    id: 'reviews',
    title: 'Total Reviews',
    value: '480',
    badge: null,
    growth: '↑ +14%',
    growthColor: 'text-emerald-600',
    icon: Star,
    iconBg: 'bg-emerald-100 text-emerald-600',
    strokeColor: '#10b981',
    fillColor: '#d1fae5',
    sparkline: [35, 30, 45, 58, 52, 70, 85],
  },
];

const analyticsData = [
  { day: 'Nov 1', visitors: 52 },
  { day: 'Nov 4', visitors: 48 },
  { day: 'Nov 7', visitors: 74 },
  { day: 'Nov 10', visitors: 62 },
  { day: 'Nov 13', visitors: 78 },
  { day: 'Nov 16', visitors: 66 },
  { day: 'Nov 19', visitors: 98 },
  { day: 'Nov 21', visitors: 84 },
  { day: 'Nov 24', visitors: 96 },
  { day: 'Nov 26', visitors: 128 },
  { day: 'Nov 28', visitors: 136 },
  { day: 'Nov 30', visitors: 104 },
];

const recentVideos = [
  {
    id: 1,
    title: 'Wedding Highlights',
    date: 'Dec 10, 2025',
    views: '1.2K',
    gradient: 'from-rose-200 via-amber-100 to-orange-200',
  },
  {
    id: 2,
    title: 'Travel Edit',
    date: 'Dec 8, 2025',
    views: '856',
    gradient: 'from-sky-200 via-teal-100 to-emerald-200',
  },
  {
    id: 3,
    title: 'Cinematic Edit',
    date: 'Dec 5, 2025',
    views: '734',
    gradient: 'from-amber-200 via-orange-200 to-indigo-300',
  },
];

const latestContacts = [
  {
    name: 'Riya Sharma',
    email: 'riya@email.com',
    subject: 'Video Editing',
    date: '2h ago',
    dot: 'bg-emerald-500',
  },
  {
    name: 'Amit Patel',
    email: 'amit@email.com',
    subject: 'Pricing',
    date: '3h ago',
    dot: 'bg-blue-500',
  },
  {
    name: 'Neha Singh',
    email: 'neha@email.com',
    subject: 'Collaboration',
    date: '5h ago',
    dot: 'bg-amber-500',
  },
  {
    name: 'Jatin Kumar',
    email: 'jatin@email.com',
    subject: 'Other',
    date: '1d ago',
    dot: 'bg-emerald-500',
  },
];

const recentUsers = [
  {
    name: 'Vikash Patel',
    email: 'vikash@gmail.com',
    role: 'User',
    date: '1h ago',
    dot: 'bg-emerald-500',
  },
  {
    name: 'Sneha Mehta',
    email: 'sneha@gmail.com',
    role: 'User',
    date: '2h ago',
    dot: 'bg-blue-500',
  },
  {
    name: 'Rahul Das',
    email: 'rahul@gmail.com',
    role: 'User',
    date: '3h ago',
    dot: 'bg-amber-500',
  },
  {
    name: 'Pooja Sharma',
    email: 'pooja@gmail.com',
    role: 'User',
    date: '1d ago',
    dot: 'bg-emerald-500',
  },
];

const quickActions = [
  { label: 'Add New Post', icon: FilePlus2, targetTab: 'posts' },
  { label: 'Upload Video', icon: UploadCloud, targetTab: 'videos' },
  { label: 'View Contacts', icon: Mail, targetTab: 'contacts' },
  { label: 'Manage Users', icon: UserCog, targetTab: 'users' },
];

function DashboardMain({ activeTab = 'dashboard', onOpenMenu, onSelectTab }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [range, setRange] = useState('Last 30 Days');

  const topHeader = (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 w-full sm:w-auto flex-1 max-w-sm">
        <button
          type="button"
          onClick={onOpenMenu}
          className="md:hidden p-2.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-4 ml-auto">
       

        <div className="flex items-center gap-2.5 bg-white border border-slate-200/80 rounded-xl px-3 py-1.5">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-700">
            AP
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-xs font-semibold text-slate-800">Arman Patel</p>
            <p className="text-[11px] text-slate-400">Admin</p>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>
      </div>
    </header>
  );

  if (activeTab === 'posts') {
    return <PostsPage topBar={topHeader} />;
  }
  if (activeTab === 'videos') {
    return <VideosPage topBar={topHeader} />;
  }
  if (activeTab === 'users') {
    return <UsersPage topBar={topHeader} />;
  }

  if (activeTab === 'contacts') {
    return <ContactsPage topBar={topHeader} />;
  }

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-screen p-4 sm:p-6 space-y-5 overflow-x-hidden">
      {topHeader}

      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100/90 border border-orange-100 p-5 sm:p-6 flex items-center justify-between">
        <div className="z-10 max-w-xl">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <span>
              Welcome Back, <span className="text-orange-500">Arman</span>!
            </span>
            <span role="img" aria-label="wave">
              👋
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Here&apos;s what&apos;s happening with your video editing portfolio today.
          </p>
          {activeTab !== 'dashboard' && (
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-100 text-orange-700 capitalize">
              Section: {activeTab}
            </span>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3 pr-2">
          <div className="w-20 h-20 rounded-full border-4 border-orange-200/80 bg-white/70 flex items-center justify-center text-orange-400 shadow-xs">
            <Video className="w-9 h-9" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-200">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>
        </div>
      </section>

      {/* Top 4 KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          const sparkData = card.sparkline.map((val, idx) => ({ idx, val }));

          return (
            <div
              key={card.id}
              className="bg-white rounded-2xl border border-slate-100 p-4 shadow-2xs flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl font-bold text-slate-900">
                      {card.value}
                    </span>
                    {card.badge && (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                        {card.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{card.title}</p>
                  <p
                    className={`text-[11px] font-semibold mt-0.5 ${card.growthColor}`}
                  >
                    {card.growth}
                  </p>
                </div>
              </div>

              <div className="w-20 h-12 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparkData}>
                    <Area
                      type="monotone"
                      dataKey="val"
                      stroke={card.strokeColor}
                      strokeWidth={2}
                      fill={card.fillColor}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </section>

      {/* Middle Row: Overview Analytics & Recent Videos */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-orange-500" />
              <h3 className="text-sm font-bold text-slate-800">
                Overview Analytics
              </h3>
            </div>

            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none"
            >
              <option>Last 30 Days</option>
              <option>Last 7 Days</option>
              <option>This Year</option>
            </select>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={analyticsData}
                margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="orangeAnalyticsFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 150]}
                  ticks={[0, 50, 100, 150]}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #fed7aa',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="visitors"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  fill="url(#orangeAnalyticsFill)"
                  activeDot={{
                    r: 5,
                    fill: '#f97316',
                    stroke: '#fff',
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <h3 className="text-sm font-bold text-slate-800">Recent Videos</h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab && onSelectTab('videos')}
              className="text-xs font-semibold text-orange-500 hover:text-orange-600 cursor-pointer"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {recentVideos.map((video) => (
              <div
                key={video.id}
                className="group rounded-xl border border-slate-100 overflow-hidden bg-slate-50/50"
              >
                <div
                  className={`h-24 w-full bg-gradient-to-br ${video.gradient} flex items-center justify-center relative`}
                >
                  <span className="w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </span>
                </div>
                <div className="p-2.5 bg-white">
                  <p className="text-xs font-semibold text-slate-800 truncate">
                    {video.title}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{video.date}</p>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1.5">
                    <Eye className="w-3 h-3 text-slate-400" />
                    <span>{video.views}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Row: Latest Contacts, Recent Users & Quick Actions */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-4 bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold text-slate-800">
                Latest Contacts
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab && onSelectTab('contacts')}
              className="text-xs font-semibold text-orange-500 hover:text-orange-600 cursor-pointer"
            >
              View All →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-semibold text-slate-400 border-b border-slate-100">
                  <th className="py-2">Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Subject</th>
                  <th className="py-2 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {latestContacts.map((item) => (
                  <tr key={item.email} className="hover:bg-slate-50/70">
                    <td className="py-2.5 font-medium text-slate-700 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${item.dot}`}
                        />
                        {item.name}
                      </span>
                    </td>
                    <td className="py-2.5 text-slate-500 whitespace-nowrap">
                      {item.email}
                    </td>
                    <td className="py-2.5 text-slate-600 whitespace-nowrap">
                      {item.subject}
                    </td>
                    <td className="py-2.5 text-right text-slate-400 whitespace-nowrap">
                      {item.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-4 bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold text-slate-800">Recent Users</h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab && onSelectTab('users')}
              className="text-xs font-semibold text-orange-500 hover:text-orange-600 cursor-pointer"
            >
              View All →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-semibold text-slate-400 border-b border-slate-100">
                  <th className="py-2">Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Role</th>
                  <th className="py-2 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {recentUsers.map((user) => (
                  <tr key={user.email} className="hover:bg-slate-50/70">
                    <td className="py-2.5 font-medium text-slate-700 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${user.dot}`}
                        />
                        {user.name}
                      </span>
                    </td>
                    <td className="py-2.5 text-slate-500 whitespace-nowrap">
                      {user.email}
                    </td>
                    <td className="py-2.5 text-slate-600 whitespace-nowrap">
                      {user.role}
                    </td>
                    <td className="py-2.5 text-right text-slate-400 whitespace-nowrap">
                      {user.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-4 bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-400" />
            <h3 className="text-sm font-bold text-slate-800">Quick Actions</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => onSelectTab && onSelectTab(action.targetTab)}
                  className="rounded-xl bg-amber-50/70 hover:bg-orange-100/80 border border-orange-100/80 p-3.5 flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer"
                >
                  <Icon className="w-5 h-5 text-orange-500" />
                  <span className="text-xs font-semibold text-slate-700">
                    {action.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default DashboardMain;