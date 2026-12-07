
import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from 'react-router-dom';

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
