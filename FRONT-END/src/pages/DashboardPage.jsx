import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import DashboardMain from '../components/DashboardMain';

function DashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 md:ml-64 min-w-0">
        <DashboardMain
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenMenu={() => setMobileMenuOpen(true)}
        />
      </div>
    </div>
  );
}

export default DashboardPage;