import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Clapperboard,
  Video,
  Users,
  Mail,
  Calendar,
  Star,
  Settings,
  User,
  LogOut,
  Play,
  X,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'posts', label: 'Posts', icon: Clapperboard },
  { id: 'videos', label: 'Videos', icon: Video },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'contacts', label: 'Contacts', icon: Mail },
//   { id: 'appointments', label: 'Appointments', icon: Calendar },
//   { id: 'reviews', label: 'Reviews', icon: Star },
//   { id: 'settings', label: 'Settings', icon: Settings },
//   { id: 'profile', label: 'Profile', icon: User },
  { id: 'logout', label: 'Logout', icon: LogOut },
];

function Sidebar({
  activeTab = 'dashboard',
  onSelectTab,
  isOpen = false,
  onClose,
}) {
  const [selected, setSelected] = useState(activeTab);

  useEffect(() => {
    setSelected(activeTab);
  }, [activeTab]);

  const handleClick = (id) => {
    setSelected(id);
    if (onSelectTab) onSelectTab(id);
    if (onClose) onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-[1px] md:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen bg-white border-r border-slate-100 flex flex-col justify-between px-4 py-5 select-none overflow-y-auto transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 px-2 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-sm shadow-orange-200">
                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
              </div>
              <div>
                <h1 className="text-base font-bold text-slate-900 leading-tight">
                  Arman Editz
                </h1>
                <p className="text-[11px] font-medium text-slate-400">
                  Video Editor Dashboard
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="md:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = selected === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
                      : 'text-slate-600 hover:bg-orange-50/70 hover:text-orange-600'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-white' : 'text-slate-500'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 space-y-4">
          <p className="text-[11px] text-center text-slate-400 leading-relaxed">
            © 2025 Arman Editz
            <br />
            All rights reserved.
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;