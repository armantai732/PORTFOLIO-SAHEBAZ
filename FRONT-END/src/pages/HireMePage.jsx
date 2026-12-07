import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Zap,
  Send,
  ArrowUpRight,
  Phone,
  Mail,
} from 'lucide-react';

const HireMePage = ({ onBackToHome }) => {
  const projectTypes = [
    'YouTube Video',
    'Instagram Reels / Shorts',
    'Cinematic & Travel',
    'Wedding Highlights',
    'Color Grading',
    'Motion Graphics',
  ];

  const packages = [
    {
      name: 'Creator Cut',
      tag: 'Reels & Shorts',
      price: '₹1,499+',
      turnaround: '24–48 hrs delivery',
      features: [
        'Hook-driven pacing & cuts',
        'Dynamic captions & SFX',
        '1080p / 4K export ready',
        '2 rounds of revisions',
      ],
      popular: false,
    },
    {
      name: 'Studio Pro',
      tag: 'YouTube & Brand',
      price: '₹3,999+',
      turnaround: '2–4 days delivery',
      features: [
        'Retention editing & storytelling',
        'Custom motion graphics & callouts',
        'Color grading & sound design',
        'Priority revisions included',
      ],
      popular: true,
    },
    {
      name: 'Cinema Signature',
      tag: 'Films & Weddings',
      price: 'Custom Quote',
      turnaround: 'Tailored timeline',
      features: [
        'Cinematic LUT & filmic grading',
        'Multi-cam sync & audio polish',
        'Teaser + full highlight master',
        'Dedicated project collaboration',
      ],
      popular: false,
    },
  ];

  const budgets = ['Under ₹2,000', '₹2,000 – ₹5,000', '₹5,000 – ₹15,000', '₹15,000+'];

  const [selectedType, setSelectedType] = useState('YouTube Video');
  const [selectedPackage, setSelectedPackage] = useState('Studio Pro');
  const [selectedBudget, setSelectedBudget] = useState('₹2,000 – ₹5,000');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    footageLink: '',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.details.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="hire-me" className="relative bg-[#FFFDFB] overflow-hidden">
      {/* 1. Luxury Hero Header */}
      <div className="relative bg-gradient-to-br from-[#FBF5EC] via-[#FFFDF9] to-[#F7E0BE] py-14 sm:py-16 border-b border-amber-200/60">
        <div className="pointer-events-none absolute -top-14 right-8 w-80 h-80 rounded-full bg-gradient-to-tr from-[#FF9800]/20 via-[#FFCA6B]/25 to-transparent blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100/90 border border-amber-300/70 text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
              <Sparkles size={13} className="text-[#FF7A00]" />
              <span>Book Your Next Edit &bull; Sahebaz Editz</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-gray-950 tracking-tight leading-[1.08]">
              Let&apos;s Craft <span className="text-[#FF7A00]">High-Impact</span> Videos Together
            </h1>

            <p className="text-base sm:text-lg font-medium text-gray-700 leading-relaxed">
              Share your footage style, turnaround needs, and vision—get a tailored
              editing plan for your channel, brand, or special event.
            </p>
          </div>

          {/* Quick Trust Card */}
          <div className="bg-white/85 backdrop-blur-md border border-amber-200/80 rounded-3xl p-5 shadow-[0_14px_34px_rgba(180,95,10,0.08)] flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-[#FF7A00]">
                <Zap size={20} strokeWidth={2.4} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-gray-950">Fast Turnaround</p>
                <p className="text-xs font-medium text-gray-600">On-time delivery guaranteed</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-[#FF7A00]">
                <ShieldCheck size={20} strokeWidth={2.4} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-gray-950">100% Client Satisfaction</p>
                <p className="text-xs font-medium text-gray-600">Polished audio, cuts &amp; grade</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Packages Selection */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-14 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
              Choose an Editing Tier
            </h2>
            <p className="mt-1 text-sm sm:text-base font-medium text-gray-600">
              Select a starting tier or customize everything in the brief below.
            </p>
          </div>
          {onBackToHome && (
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D96000] hover:text-[#FF7A00] self-start sm:self-auto"
            >
              <span>Back to Home</span>
              <ArrowUpRight size={16} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const isSelected = selectedPackage === pkg.name;
            return (
              <div
                key={pkg.name}
                onClick={() => setSelectedPackage(pkg.name)}
                className={`relative cursor-pointer rounded-3xl p-7 transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#FFF9F0] to-[#FDEBD0] border-2 border-[#FF7A00] shadow-[0_16px_38px_rgba(255,122,0,0.16)] -translate-y-1'
                    : 'bg-white border border-amber-200/75 hover:border-[#FF9800] shadow-[0_8px_24px_rgba(0,0,0,0.03)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-[#B45309]">
                      {pkg.tag}
                    </span>
                    {pkg.popular && (
                      <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-gradient-to-r from-[#FFA000] to-[#FF7300] text-white">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-black text-gray-950">{pkg.name}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-[#E66500]">
                      {pkg.price}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      / per project
                    </span>
                  </div>

                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 bg-amber-50 border border-amber-200/70 px-3 py-1.5 rounded-xl">
                    <Clock size={14} className="text-[#FF7A00]" />
                    <span>{pkg.turnaround}</span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2.5 text-sm font-semibold text-gray-800"
                      >
                        <CheckCircle2
                          size={17}
                          className="text-white fill-[#FF7A00] shrink-0"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-amber-200/60 flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-gray-700">
                    {isSelected ? 'Selected Tier' : 'Select Tier'}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-[#FF7A00]' : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF7A00]" />
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Project Brief Form & Direct Booking Sidebar */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-amber-200/80 p-6 sm:p-9 shadow-[0_12px_34px_rgba(0,0,0,0.04)]">
            <h2 className="text-2xl font-extrabold text-gray-950 mb-6">
              Project Brief
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Video Format / Type Pills */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  What type of video do you need?
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {projectTypes.map((type) => {
                    const active = selectedType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                          active
                            ? 'bg-gradient-to-r from-[#FFA000] to-[#FF7300] text-white shadow-[0_4px_14px_rgba(255,122,0,0.3)]'
                            : 'bg-[#FDF7F0] text-gray-800 border border-amber-200/80 hover:border-[#FF8C00]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget Range */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Estimated Budget
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {budgets.map((budget) => {
                    const active = selectedBudget === budget;
                    return (
                      <button
                        key={budget}
                        type="button"
                        onClick={() => setSelectedBudget(budget)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-center transition-all ${
                          active
                            ? 'bg-[#18181B] text-[#FFB800] border border-amber-400/50 shadow-sm'
                            : 'bg-[#FDFBF8] text-gray-800 border border-gray-200 hover:border-[#FF8C00]'
                        }`}
                      >
                        {budget}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hire-name" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="hire-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-gray-200 text-sm font-medium text-gray-900 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="hire-email" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="hire-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-gray-200 text-sm font-medium text-gray-900 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Phone & Drive/Reference Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hire-phone" className="block text-sm font-bold text-gray-800 mb-1.5">
                    WhatsApp / Phone Number
                  </label>
                  <input
                    id="hire-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 96623 53241"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-gray-200 text-sm font-medium text-gray-900 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="hire-link" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Raw Footage / Reference Link
                  </label>
                  <input
                    id="hire-link"
                    name="footageLink"
                    type="url"
                    value={formData.footageLink}
                    onChange={handleChange}
                    placeholder="Google Drive / YouTube / Instagram link"
                    className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-gray-200 text-sm font-medium text-gray-900 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label htmlFor="hire-details" className="block text-sm font-bold text-gray-800 mb-1.5">
                  Project Details &amp; Style Notes *
                </label>
                <textarea
                  id="hire-details"
                  name="details"
                  rows={4}
                  required
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Tell me about the video length, target platform, pacing, captions, or reference style..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FDFBF8] border border-gray-200 text-sm font-medium text-gray-900 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors resize-y"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] hover:from-[#FF9100] hover:to-[#E66400] shadow-[0_8px_24px_rgba(255,136,0,0.35)] transition-all duration-200 active:scale-[0.99]"
              >
                <span>Send Hire Request</span>
                <Send size={18} strokeWidth={2.4} />
              </button>

              {submitted && (
                <div className="flex items-center gap-2.5 text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3.5">
                  <CheckCircle2 size={19} className="text-emerald-600 shrink-0" />
                  <span>
                    Request received for <strong>{selectedType}</strong> ({selectedPackage},{' '}
                    {selectedBudget}). Sahebaz Editz will reach out shortly!
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Right Summary & Direct Contact Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl bg-gradient-to-b from-[#141416] to-[#23190E] text-white p-7 border border-amber-400/25 shadow-[0_16px_38px_rgba(0,0,0,0.16)]">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#FFA800]">
                Selected Summary
              </span>
              <h3 className="mt-2 text-xl font-black">{selectedPackage}</h3>

              <div className="mt-5 space-y-3 text-sm border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Category</span>
                  <span className="font-bold text-amber-200">{selectedType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Budget</span>
                  <span className="font-bold text-amber-200">{selectedBudget}</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Direct Channels
                </p>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-sm font-semibold text-gray-200 hover:text-[#FFA800] transition-colors"
                >
                  <Phone size={16} className="text-[#FFA800]" />
                  <span>+91 96623 53241</span>
                </a>
                <a
                  href="mailto:sahebazeditz@gmail.com"
                  className="flex items-center gap-3 text-sm font-semibold text-gray-200 hover:text-[#FFA800] transition-colors"
                >
                  <Mail size={16} className="text-[#FFA800]" />
                  <span>sahebazeditz@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HireMePage;