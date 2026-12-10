
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeLink, setActiveLink] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Work', href: '/work' },
    { name: 'Services', href: '/services' },
    { name: 'Skills', href: '/skills' },
    // { name: 'Reviews', href: '/reviews' },
    // { name: 'Contact', href: '/contact' },
  ];

  // Active link automatically update
  useEffect(() => {
    const currentPage = navItems.find(
      (item) => item.href === location.pathname
    );

    setActiveLink(currentPage?.name || 'Home');
  }, [location.pathname]);

  // Navigation function
  const handleNavigate = (item) => {
    navigate(item.href);
    setMobileMenuOpen(false);
  };

  const handleHireMe = () => {
    navigate('/contact');
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-[0_2px_15px_rgba(0,0,0,0.04)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => handleNavigate(navItems[0])}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 flex items-center justify-center">
            <svg
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <defs>
                <linearGradient
                  id="sahebazGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FFB800" />
                  <stop offset="100%" stopColor="#FF7A00" />
                </linearGradient>
              </defs>

              <path
                d="M27.5 12.5C27.5 9.5 24.5 7.5 20 7.5C15.5 7.5 12.5 9.8 12.5 13C12.5 16.5 16 18 20.5 19.2C25.5 20.5 28.5 22.3 28.5 26.5C28.5 30.2 25 32.5 19.8 32.5C14.8 32.5 11.5 30 11.5 26.5"
                stroke="url(#sahebazGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              <circle cx="20" cy="20" r="2.2" fill="#111827" />
            </svg>
          </div>

          <span className="text-[22px] font-extrabold tracking-tight text-gray-950">
            Sahebaz Editz
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeLink === item.name;

            return (
              <button
                key={item.name}
                onClick={() => handleNavigate(item)}
                className={`text-[15px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#FF8C00]'
                    : 'text-gray-900 hover:text-[#FF8C00]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Hire Me Button */}
        <div className="hidden md:block">
          <button
            onClick={handleHireMe}
            className="inline-flex items-center justify-center px-7 py-3 rounded-full text-[15px] font-bold text-white bg-gradient-to-r from-[#FFA800] to-[#FF7A00] hover:from-[#FF9900] hover:to-[#E66C00] shadow-[0_4px_14px_rgba(255,140,0,0.35)] transition-all duration-200 active:scale-95"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-gray-900 hover:text-[#FF8C00]"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-5 space-y-4 shadow-lg">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = activeLink === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => handleNavigate(item)}
                  className={`text-left text-base font-semibold ${
                    isActive ? 'text-[#FF8C00]' : 'text-gray-900'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <button
            onClick={handleHireMe}
            className="block w-full text-center py-3 rounded-full text-base font-bold text-white bg-gradient-to-r from-[#FFA800] to-[#FF7A00]"
          >
            Hire Me
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
