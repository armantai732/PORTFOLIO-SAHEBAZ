import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from 'react-router-dom';
import { Lock, LogIn, Home as HomeIcon } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import WorkSection from './components/WorkSection';
import AboutSection from './pages/AboutSection';
import WorkPage from './pages/WorkPage';
import ServicesPage from './pages/ServicesPage';
import SkillsPage from './pages/SkillsPage';
import ContactPage from './pages/ContactPage';
import Footer from './components/Footer';
import HireMePage from './pages/HireMePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import RegisterPage from './pages/RegisterPage';

// Helper to read admin status from localStorage 'user'
function isAdminUser() {
  try {
    const rawUser = localStorage.getItem('user');
    if (!rawUser) return false;
    const parsedUser = JSON.parse(rawUser);
    return (
      parsedUser &&
      typeof parsedUser === 'object' &&
      String(parsedUser.role || '').toLowerCase() === 'admin'
    );
  } catch {
    return false;
  }
}

// Private / Admin-only guard for /dashboard
function PrivateAdminRoute({ children }) {
  const { pathname } = useLocation();
  const [hasAdminAccess, setHasAdminAccess] = useState(() => isAdminUser());

  useEffect(() => {
    setHasAdminAccess(isAdminUser());
  }, [pathname]);

  useEffect(() => {
    const syncStorage = () => setHasAdminAccess(isAdminUser());
    window.addEventListener('storage', syncStorage);
    return () => window.removeEventListener('storage', syncStorage);
  }, []);

  if (!hasAdminAccess) {
    return <PrivateAccessPage />;
  }

  return children;
}

// Private Page shown when user is not an admin
function PrivateAccessPage() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 py-16 bg-gradient-to-br from-[#FBF5EC] via-[#FFFDF9] to-[#F7E0BE]">
      <div className="max-w-md w-full rounded-3xl bg-white/95 backdrop-blur-md border border-amber-200/80 p-8 sm:p-10 shadow-[0_20px_50px_rgba(24,24,27,0.08)]">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#FFA800] to-[#FF7A00] text-white flex items-center justify-center shadow-[0_10px_24px_rgba(255,122,0,0.3)]">
          <Lock size={30} strokeWidth={2.4} />
        </div>

        <span className="mt-5 inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-100 text-[#B45309] border border-amber-300/70">
          Private Route
        </span>

        <h1 className="mt-3 text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
          Private Access Only
        </h1>

        <p className="mt-2.5 text-sm sm:text-base font-medium text-gray-600 leading-relaxed">
          This dashboard is private. Please login with an{' '}
          <span className="font-bold text-gray-900">admin</span> account to
          continue.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#FFA800] to-[#FF7A00] hover:shadow-lg transition"
          >
            <LogIn size={16} />
            <span>Login as Admin</span>
          </Link>

          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-gray-800 bg-[#FDF7F0] hover:bg-amber-100/70 border border-amber-200/80 transition"
          >
            <HomeIcon size={16} />
            <span>Back To Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Scroll to top
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
}

// 404 Not Found Page
function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 bg-[#FCFAF8]">
      <h1 className="text-8xl sm:text-9xl font-black text-[#FF8C00]">
        404
      </h1>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-4">
        Page Not Found!
      </h2>

      <p className="text-gray-600 mt-3 max-w-md">
        Sorry, the page you are looking for doesn't exist
        or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-7 px-8 py-3 rounded-full text-white font-bold bg-gradient-to-r from-[#FFA800] to-[#FF7A00] hover:shadow-lg transition"
      >
        Back To Home
      </Link>
    </div>
  );
}

// Home Page
function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <WorkSection />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/about" element={<AboutSection />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/hire" element={<HireMePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/dashboard"
              element={
                <PrivateAdminRoute>
                  <DashboardPage />
                </PrivateAdminRoute>
              }
            />

            {/* Privacy Policy */}
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />

            {/* Unknown URL */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;