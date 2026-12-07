import React, { useState } from 'react';
import { Phone, Mail, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const contactDetails = [
        {
            icon: Phone,
            title: '+91 96623 53241',
            subtitle: '(Call / WhatsApp)',
            href: 'tel:+919662353241',
        },
        {
            icon: Mail,
            title: 'sahebazeditz@gmail.com',
            subtitle: '(Email)',
            href: 'mailto:sahebazeditz@gmail.com',
        },
        {
            icon: FaInstagram,
            title: '@sahebazeditz',
            subtitle: '(Instagram)',
            href: 'https://instagram.com',
        },
        {
            icon: MapPin,
            title: 'Ahmedabad, Gujarat',
            subtitle: '(India)',
            href: null,
        },
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            return;
        }
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="relative bg-white overflow-hidden">
            {/* 1. Top Warm Header Banner with Paper Plane Graphic */}
            <div className="relative bg-gradient-to-r from-[#FCF8F3] via-[#FDF9F5] to-[#FCEAD4] py-12 sm:py-16 border-b border-orange-100/70">
                {/* Subtle Circular Rings & Glow on Right */}
                <div className="pointer-events-none absolute -top-12 right-4 w-80 h-80 rounded-full border border-orange-200/60" />
                <div className="pointer-events-none absolute -top-6 right-10 w-64 h-64 rounded-full border border-orange-200/50" />
                <div className="pointer-events-none absolute top-0 right-0 w-72 h-72 rounded-full bg-[#FFBE66]/30 blur-2xl" />

                <div className="relative max-w-6xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-gray-950 tracking-tight">
                            Contact Me
                        </h2>
                        <p className="mt-2.5 text-base sm:text-lg font-medium text-gray-800 leading-snug">
                            Have a project in mind? <br />
                            Let&apos;s talk!
                        </p>
                    </div>

                    {/* Right Paper Plane Graphic */}
                    <div className="shrink-0 pr-1 sm:pr-6">
                        <svg
                            viewBox="0 0 140 120"
                            className="w-28 sm:w-36 h-auto drop-shadow-[0_12px_20px_rgba(255,122,0,0.3)]"
                            fill="none"
                        >
                            <defs>
                                <linearGradient id="planeLight" x1="15" y1="20" x2="120" y2="85" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#FFC233" />
                                    <stop offset="100%" stopColor="#FF8800" />
                                </linearGradient>
                                <linearGradient id="planeDark" x1="35" y1="55" x2="95" y2="105" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#FF7A00" />
                                    <stop offset="100%" stopColor="#D94E00" />
                                </linearGradient>
                            </defs>
                            {/* Dashed Flight Trail */}
                            <path
                                d="M12 86C24 88 34 83 40 76"
                                stroke="#FF8C00"
                                strokeWidth="2.5"
                                strokeDasharray="4 4"
                                strokeLinecap="round"
                            />
                            {/* Main Top Wing */}
                            <path
                                d="M124 22L22 56L54 69L124 22Z"
                                fill="url(#planeLight)"
                            />
                            {/* Lower Fold */}
                            <path
                                d="M124 22L54 69L66 96L82 77L124 22Z"
                                fill="url(#planeDark)"
                            />
                            {/* Inner Crease */}
                            <path
                                d="M124 22L66 96L54 69L124 22Z"
                                fill="#FF9800"
                                fillOpacity="0.65"
                            />
                        </svg>
                    </div>
                </div>
            </div>

            {/* 2. Main Contact Grid (Left Info Card + Right Form) */}
            <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-10 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">

                    {/* Left Column: Contact Details Card */}
                    <div className="lg:col-span-5 bg-[#FCF9F5] border border-[#F1E8DD] rounded-2xl p-6 sm:p-7 space-y-6 shadow-[0_6px_22px_rgba(0,0,0,0.03)]">
                        {contactDetails.map((item, index) => {
                            const IconComponent = item.icon;
                            const content = (
                                <div className="flex items-start gap-4 group">
                                    <div className="w-11 h-11 rounded-xl bg-[#FFF0DC] flex items-center justify-center text-[#FF6B00] shrink-0 group-hover:scale-105 transition-transform">
                                        <IconComponent size={22} strokeWidth={2.3} />
                                    </div>
                                    <div>
                                        <p className="text-base sm:text-[17px] font-extrabold text-gray-950 group-hover:text-[#FF6B00] transition-colors">
                                            {item.title}
                                        </p>
                                        <p className="text-xs sm:text-sm font-medium text-gray-600 mt-0.5">
                                            {item.subtitle}
                                        </p>
                                    </div>
                                </div>
                            );

                            if (item.href) {
                                return (
                                    <a
                                        key={index}
                                        href={item.href}
                                        target={item.href.startsWith('http') ? '_blank' : undefined}
                                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                                        className="block"
                                    >
                                        {content}
                                    </a>
                                );
                            }

                            return <div key={index}>{content}</div>;
                        })}
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Your Name */}
                            <div>
                                <label htmlFor="name" className="sr-only">
                                    Your Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your Name"
                                    className="w-full px-5 py-3.5 rounded-xl bg-[#FDFBF8] border border-gray-200 text-gray-900 placeholder-gray-500 text-sm sm:text-base font-medium focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                                />
                            </div>

                            {/* Your Email */}
                            <div>
                                <label htmlFor="email" className="sr-only">
                                    Your Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Your Email"
                                    className="w-full px-5 py-3.5 rounded-xl bg-[#FDFBF8] border border-gray-200 text-gray-900 placeholder-gray-500 text-sm sm:text-base font-medium focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                                />
                            </div>

                            {/* Your Message */}
                            <div>
                                <label htmlFor="message" className="sr-only">
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your Message.."
                                    className="w-full px-5 py-3.5 rounded-xl bg-[#FDFBF8] border border-gray-200 text-gray-900 placeholder-gray-500 text-sm sm:text-base font-medium focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors resize-y min-h-[140px]"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-1">
                                <button
                                    type="submit"
                                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] hover:from-[#FF9100] hover:to-[#E66400] shadow-[0_8px_22px_rgba(255,136,0,0.35)] transition-all duration-200 active:scale-[0.99]"
                                >
                                    <span>Send Message</span>
                                    <ArrowRight size={19} strokeWidth={2.5} />
                                </button>
                            </div>

                            {/* Confirmation Message */}
                            {submitted && (
                                <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                                    <span>Thank you! Your message has been sent to Sahebaz Editz.</span>
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                {/* 3. Bottom Follow Me Social Row */}
                <div className="mt-10 flex flex-wrap items-center gap-4">
                    <span className="text-base sm:text-lg font-extrabold text-gray-950">
                        Follow Me :
                    </span>

                    <div className="flex items-center gap-3">
                        {/* Instagram Icon with Orange Ring */}
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                            className="w-10 h-10 rounded-xl bg-white border-2 border-[#FF8C00] flex items-center justify-center text-[#E1306C] hover:scale-105 transition-transform shadow-sm"
                        >
                            <FaInstagram size={20} strokeWidth={2.3} />
                        </a>

                        {/* YouTube Icon */}
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="YouTube"
                            className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#FF0000] hover:scale-105 transition-transform shadow-sm"
                        >
                            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                        </a>

                        {/* Facebook Icon */}
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Facebook"
                            className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center text-white hover:scale-105 transition-transform shadow-sm"
                        >
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                                <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z" />
                            </svg>
                        </a>

                        {/* X (Twitter) Icon */}
                        <a
                            href="https://x.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="X"
                            className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-950 hover:scale-105 transition-transform shadow-sm"
                        >
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Right Orange Wave Accent */}
            <div className="pointer-events-none relative w-full h-12 sm:h-16 overflow-hidden">
                <svg
                    viewBox="0 0 1440 110"
                    fill="none"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                >
                    <path
                        d="M640 110C920 92 1160 32 1440 12V110H640Z"
                        fill="#FFD494"
                        fillOpacity="0.6"
                    />
                    <path
                        d="M780 110C1030 88 1230 42 1440 28V110H780Z"
                        fill="#FF9800"
                        fillOpacity="0.9"
                    />
                </svg>
            </div>
        </section>
    );
};

export default ContactPage;