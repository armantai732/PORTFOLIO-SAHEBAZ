import React from 'react';
import { Phone, Mail, MapPin, } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { href, Link } from 'react-router-dom';

const Footer = () => {
    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Work', href: '/work' },
        { name: 'Services', href: '/services' },
        { name: 'Skills', href: '/skills' },
        { name: 'Contact', href: '/contact' },
    ];

    const servicesLinks = [
        { name: 'Video Editing' },
        { name: 'Color Grading' },
        { name: 'Motion Graphics' },
        { name: 'Reels Editing' },
        { name: 'YouTube Editing' },
        { name: 'Privacy Policy' , href : '/privacy-policy' },
    ];

    return (
        <footer className="relative bg-gradient-to-b from-[#FFFDFB] to-[#FFF6EB] pt-14 overflow-hidden border-t border-orange-100/70">
            {/* Main Footer Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10">

                    {/* Column 1: Brand Logo, Tagline & Social Icons */}
                    <div className="lg:col-span-4 space-y-3.5">
                        {/* Logo matching Navbar */}
                        <a href="#home" className="inline-flex items-center gap-2.5">
                            <div className="w-8 h-8 flex items-center justify-center">
                                <svg
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-full h-full"
                                >
                                    <defs>
                                        <linearGradient id="footerSahebazGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#FFB800" />
                                            <stop offset="100%" stopColor="#FF7A00" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M27.5 12.5C27.5 9.5 24.5 7.5 20 7.5C15.5 7.5 12.5 9.8 12.5 13C12.5 16.5 16 18 20.5 19.2C25.5 20.5 28.5 22.3 28.5 26.5C28.5 30.2 25 32.5 19.8 32.5C14.8 32.5 11.5 30 11.5 26.5"
                                        stroke="url(#footerSahebazGrad)"
                                        strokeWidth="4.5"
                                        strokeLinecap="round"
                                    />
                                    <circle cx="20" cy="20" r="2.2" fill="#111827" />
                                </svg>
                            </div>
                            <span className="text-xl font-extrabold tracking-tight text-gray-950">
                                Sahebaz Editz
                            </span>
                        </a>

                        <div className="space-y-1">
                            <p className="text-[15px] font-bold text-gray-900">
                                Professional Video Editor
                            </p>
                            <p className="text-sm font-medium text-gray-600">
                                Create &bull; Edit &bull; Inspire
                            </p>
                        </div>

                        {/* Monochrome Social Icons matching image */}
                        <div className="pt-2 flex items-center gap-3.5 text-gray-950">
                            {/* Instagram */}
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="hover:text-[#FF7A00] transition-colors"
                            >
                                <FaInstagram size={20} strokeWidth={2.2} />
                            </a>

                            {/* YouTube */}
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="YouTube"
                                className="hover:text-[#FF7A00] transition-colors"
                            >
                                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>

                            {/* Facebook */}
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className="hover:text-[#FF7A00] transition-colors"
                            >
                                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                                    <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
                                </svg>
                            </a>

                            {/* X (Twitter) */}
                            <a
                                href="https://x.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="X"
                                className="hover:text-[#FF7A00] transition-colors"
                            >
                                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="lg:col-span-2">
                        <h4 className="text-base font-extrabold text-gray-950 mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-sm sm:text-[15px] font-medium text-gray-700 hover:text-[#FF7A00] transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div className="lg:col-span-3">
                        <h4 className="text-base font-extrabold text-gray-950 mb-4">
                            Services
                        </h4>
                        <ul className="space-y-2.5">
                            {servicesLinks.map((service) => (
                                <li key={service.name}>
                                    <a
                                        href={service.href}
                                        className="text-sm sm:text-[15px] font-medium text-gray-700 hover:text-[#FF7A00] transition-colors"
                                    >
                                        {service.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div className="lg:col-span-3">
                        <h4 className="text-base font-extrabold text-gray-950 mb-4">
                            Contact Info
                        </h4>
                        <ul className="space-y-3.5 text-sm sm:text-[15px] font-medium text-gray-800">
                            <li>
                                <a
                                    href="tel:+919662353241"
                                    className="inline-flex items-center gap-3 hover:text-[#FF7A00] transition-colors"
                                >
                                    <Phone size={17} className="text-gray-950 fill-gray-950 shrink-0" />
                                    <span>+91 96623 53241</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:sahebazeditz@gmail.com"
                                    className="inline-flex items-center gap-3 hover:text-[#FF7A00] transition-colors"
                                >
                                    <Mail size={17} className="text-gray-950 shrink-0" />
                                    <span>sahebazeditz@gmail.com</span>
                                </a>
                            </li>
                            <li className="inline-flex items-center gap-3">
                                <MapPin size={17} className="text-gray-950 shrink-0" />
                                <span>Ahmedabad, Gujarat</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Divider & Copyright Bar */}
                <div className="border-t border-orange-200/70 pt-5 pb-12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-gray-800">
                    <p>&copy; 2025 Sahebaz Editz. All rights reserved.</p>
                    <p className="flex items-center gap-1.5">
                        <span>Made with</span>
                        <span className="text-red-500 text-base leading-none" role="img" aria-label="love">
                            ❤️
                        </span>
                        <span>for creators</span>
                    </p>
                </div>
            </div>

            {/* Bottom Full-Width Flowing Orange Wave Accent */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-14 sm:h-20 overflow-hidden">
                <svg
                    viewBox="0 0 1440 120"
                    fill="none"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                >
                    {/* Soft Back Wave */}
                    <path
                        d="M0 95C320 120 680 45 1040 72C1240 86 1360 40 1440 15V120H0V95Z"
                        fill="#FFD494"
                        fillOpacity="0.65"
                    />
                    {/* Rich Orange Front Wave */}
                    <path
                        d="M0 72C260 125 560 65 880 85C1140 100 1320 75 1440 50V120H0V72Z"
                        fill="#FF9800"
                        fillOpacity="0.88"
                    />
                </svg>
            </div>
        </footer>
    );
};

export default Footer;