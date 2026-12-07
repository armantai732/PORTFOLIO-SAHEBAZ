import React from 'react';
import {
    CheckCircle2,
    Lightbulb,
    GraduationCap,
    ShieldCheck,
    HeartHandshake,
    ChevronRight,
    Crown,
} from 'lucide-react';

const AboutSection = () => {
    const skills = [
        'Video Editing',
        'Motion Graphics',
        'Content Creation',
        'Creative Storytelling',
    ];

    const journey = [
        {
            year: '2023',
            desc: 'Started video editing journey',
        },
        {
            year: '2024',
            desc: 'Worked on freelance projects',
        },
        {
            year: '2025',
            desc: 'Growing as a professional editor',
        },
    ];

    const drivers = [
        {
            icon: Lightbulb,
            title: 'Creativity',
        },
        {
            icon: GraduationCap,
            title: 'Learning',
        },
        {
            icon: ShieldCheck,
            title: 'Quality Work',
        },
        {
            icon: HeartHandshake,
            title: 'Client Happiness',
        },
    ];

    return (
        <section id="about" className="bg-[#FFFDFB] overflow-hidden">
            {/* 1. Top Warm Header Banner */}
            <div className="relative bg-gradient-to-br from-[#FBF5EC] via-[#FFFDF9] to-[#F7E0BE] py-14 sm:py-16 border-b border-amber-200/60 overflow-hidden">
                {/* Decorative Ambient Glows */}
                <div className="pointer-events-none absolute -top-16 right-8 w-80 h-80 rounded-full bg-gradient-to-tr from-[#FF9800]/20 via-[#FFCA6B]/25 to-transparent blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 left-12 w-64 h-64 rounded-full bg-[#FFD99B]/30 blur-2xl" />

                <div className="relative max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    {/* Left: Pill Tag + Heading + Breadcrumb + Bio */}
                    <div className="space-y-3">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100/90 border border-amber-300/70 text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
                            <span>Sahebaz Editz &bull; Studio Profile</span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-gray-950 tracking-tight leading-[1.08]">
                            About <span className="text-[#FF7A00]">Me</span>
                        </h2>

                        {/* Breadcrumb */}
                        <div className="flex items-center gap-1.5 text-sm font-semibold">
                            <a
                                href="#home"
                                className="text-gray-800 hover:text-[#FF7A00] transition-colors"
                            >
                                Home
                            </a>
                            <ChevronRight size={14} className="text-[#FF7A00]" />
                            <span className="text-amber-900/80">About</span>
                        </div>

                        <p className="pt-1 text-base sm:text-lg font-medium text-gray-700 max-w-md leading-relaxed">
                            Passionate Video Editor with a <br className="hidden sm:inline" />
                            creative mindset.
                        </p>
                    </div>

                    {/* Right: Luxury Glass Badge for "Video Editor" */}
                    <div className="self-start md:self-center relative rounded-3xl bg-white/85 backdrop-blur-md border border-amber-200/80 px-7 py-5 shadow-[0_14px_34px_rgba(180,95,10,0.1)]">
                        <div className="text-center">
                            <div
                                style={{ fontFamily: "'Caveat', cursive" }}
                                className="text-4xl sm:text-5xl font-bold text-gray-950 leading-[0.88] -rotate-6 select-none"
                            >
                                <div>Video</div>
                                <div>Editor</div>
                            </div>

                            {/* Hand-drawn style copper-orange underline */}
                            <svg
                                viewBox="0 0 140 16"
                                fill="none"
                                className="w-28 sm:w-32 mx-auto mt-1.5 -rotate-3"
                            >
                                <path
                                    d="M4 11C42 4 98 3 136 7M24 14C62 10 95 10 118 12"
                                    stroke="#FF7A00"
                                    strokeWidth="3.5"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Main Bio & Hoodie Photo Section */}
            <div className="max-w-6xl mx-auto px-6 lg:px-10 py-14 sm:py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">

                    {/* Left: Hoodie Photo Card with Sahebaz Editz Print */}
                    <div className="md:col-span-5 flex justify-center">
                        <div className="group relative w-full max-w-[340px] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_45px_rgba(180,95,10,0.14)] ring-1 ring-amber-200/70 bg-gray-900">
                            {/* Hoodie Image */}
                            <img
                                src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80"
                                alt="Sahebaz Editz Hoodie"
                                className="w-full h-full object-cover object-center brightness-90 group-hover:scale-105 transition-transform duration-500"
                            />
                            {/* Dark overlay for text readability on hoodie */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                            {/* Custom Script Print Overlay on Hoodie */}
                            <div className="absolute inset-x-0 bottom-14 flex flex-col items-center justify-center text-center pointer-events-none select-none">
                                <div className="relative inline-block">
                                    <Crown
                                        size={26}
                                        className="absolute -top-5 -right-5 text-[#FFB800] fill-[#FFB800]/25 rotate-12"
                                    />
                                    <span
                                        style={{ fontFamily: "'Caveat', cursive" }}
                                        className="block text-4xl sm:text-[42px] font-bold text-white leading-none drop-shadow-[0_3px_8px_rgba(0,0,0,0.85)] -rotate-6"
                                    >
                                        Sahebaz
                                    </span>
                                    <span
                                        style={{ fontFamily: "'Caveat', cursive" }}
                                        className="block text-3xl sm:text-4xl font-bold text-white leading-none drop-shadow-[0_3px_8px_rgba(0,0,0,0.85)] -rotate-6 mt-0.5"
                                    >
                                        Editz
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Intro Text, Checklist & Signature */}
                    <div className="md:col-span-7 space-y-5">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950 flex items-center gap-2">
                            <span>Hi, I&apos;m Sahebaz Tai</span>
                            <span className="text-2xl sm:text-3xl" role="img" aria-label="wave">
                                👋
                            </span>
                        </h3>

                        <p className="text-base sm:text-[17px] text-gray-700 leading-relaxed font-medium">
                            I&apos;m a passionate Video Editor with over 2+ years of experience in
                            creating engaging and professional videos. I love turning ideas into
                            visual stories that connect with people.
                        </p>

                        {/* Orange Checkmark List */}
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {skills.map((skill, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-center gap-3 rounded-xl bg-[#FDF7F0] border border-amber-100/90 px-3.5 py-2.5 text-sm sm:text-[15px] font-bold text-gray-900 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="text-white fill-[#FF7A00] shrink-0"
                                    />
                                    <span>{skill}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Right Aligned Handwritten Signature */}
                        <div className="pt-3 flex justify-end">
                            <div className="text-center pr-2">
                                <p
                                    style={{ fontFamily: "'Caveat', cursive" }}
                                    className="text-3xl sm:text-4xl font-bold text-gray-900 -rotate-6"
                                >
                                    Sahebaz Tai
                                </p>
                                <svg
                                    viewBox="0 0 160 12"
                                    fill="none"
                                    className="w-36 sm:w-40 mx-auto -mt-1 -rotate-3"
                                >
                                    <path
                                        d="M4 8C55 3 110 3 156 6"
                                        stroke="#FF8C00"
                                        strokeWidth="2.8"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* 3. My Journey Timeline Section */}
            <div className="bg-gradient-to-b from-[#FDF8F2] to-[#F9EFE3] py-12 sm:py-14 border-y border-amber-200/60">
                <div className="max-w-6xl mx-auto px-6 lg:px-10">
                    <h3 className="text-2xl sm:text-[26px] font-extrabold text-gray-950 mb-9">
                        My Journey
                    </h3>

                    <div className="relative">
                        {/* Horizontal Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-2.5 left-[16.66%] right-[16.66%] h-[2px] bg-gradient-to-r from-[#F9C784] via-[#FF9800] to-[#F9C784]" />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-amber-200/80">
                            {journey.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="relative flex flex-col items-center text-center px-6"
                                >
                                    {/* Orange Timeline Dot */}
                                    <div className="relative z-10 w-5 h-5 rounded-full bg-gradient-to-br from-[#FFB000] to-[#FF6B00] ring-4 ring-[#FFE4C2] shadow-sm mb-4" />

                                    <h4 className="text-lg font-extrabold text-gray-950">
                                        {item.year}
                                    </h4>
                                    <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-gray-700 max-w-[210px]">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. What Drives Me? & Quote Section */}
            <div className="max-w-6xl mx-auto px-6 lg:px-10 py-14 sm:py-16">
                <h3 className="text-2xl sm:text-[26px] font-extrabold text-gray-950 mb-6">
                    What Drives Me?
                </h3>

                {/* 4 Warm Peach Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {drivers.map((item, idx) => {
                        const IconComponent = item.icon;
                        return (
                            <div
                                key={idx}
                                className="group bg-gradient-to-b from-[#FFF9F2] to-[#FCEFD9] hover:from-[#FFF3E4] hover:to-[#FBE2C2] border border-amber-200/70 rounded-2xl py-6 px-4 flex flex-col items-center justify-center text-center shadow-[0_6px_20px_rgba(255,138,0,0.05)] hover:shadow-[0_12px_26px_rgba(255,138,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFE7C7] to-[#FFD299] flex items-center justify-center text-[#E66500] mb-3 shadow-inner group-hover:scale-105 transition-transform">
                                    <IconComponent size={25} strokeWidth={2.3} />
                                </div>
                                <span className="text-[15px] sm:text-base font-bold text-gray-900">
                                    {item.title}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Quote Banner */}
                <div className="mt-7 bg-gradient-to-r from-[#FFF8F0] via-[#FDF1E2] to-[#FCE8CE] border border-amber-200/80 rounded-2xl px-6 py-6 sm:px-10 sm:py-7 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left shadow-[0_8px_24px_rgba(0,0,0,0.03)]">
                    <span className="text-5xl font-black text-[#FF7A00] leading-none select-none">
                        &ldquo;
                    </span>
                    <div>
                        <p className="text-base sm:text-lg font-semibold text-gray-800 leading-relaxed">
                            Great editing is not just about cutting clips, <br className="hidden sm:inline" />
                            it&apos;s about{' '}
                            <span className="text-[#D96000] font-bold">creating emotions.</span>
                        </p>
                        <p className="mt-1 text-sm font-bold text-gray-900">
                            — Sahebaz Tai
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;