import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Sparkles,
    CheckCircle2,
    ShieldCheck,
} from 'lucide-react';
import { registerUser } from '../../api';

const RegisterPage = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'user',
        agreeTerms: true,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setErrorMessage('');
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrorMessage("");
        setSuccessMessage("");

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password.trim()
        ) {
            setErrorMessage("Please fill in all required fields.");
            return;
        }

        if (formData.password.length < 6) {
            setErrorMessage("Password must be at least 6 characters long.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setErrorMessage("Password and Confirm Password do not match.");
            return;
        }

        if (!formData.agreeTerms) {
            setErrorMessage("Please accept the Terms & Privacy Policy.");
            return;
        }

        try {
            const userData = {
                username: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password,
            };

            const response = await registerUser(userData);
            const savedUser = response?.user || JSON.parse(localStorage.getItem('user') || '{}');
            const isAdmin = String(savedUser?.role || '').toLowerCase() === 'admin';

            setSuccessMessage(
                `Account created for ${savedUser?.username || formData.name.trim()}! Redirecting...`
            );

            setTimeout(() => {
                if (isAdmin) {
                    navigate("/dashboard");
                } else {
                    navigate("/contact");
                }
            }, 500);

        } catch (error) {
            setErrorMessage(error.message || "Registration failed.");
        }
    };

    return (
        <section className="relative min-h-[calc(100vh-5rem)] bg-gradient-to-br from-[#FBF5EC] via-[#FFFDF9] to-[#F7E0BE] py-12 sm:py-16 px-6 lg:px-10 flex items-center justify-center overflow-hidden">
            {/* Ambient Warm Glows */}
            <div className="pointer-events-none absolute -top-20 -right-12 w-96 h-96 rounded-full bg-gradient-to-tr from-[#FF9800]/20 via-[#FFCA6B]/25 to-transparent blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#FFD99B]/35 blur-3xl" />

            <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white/95 backdrop-blur-md border border-amber-200/80 shadow-[0_24px_60px_rgba(24,24,27,0.1)]">

                {/* Left Luxury Obsidian & Amber Brand Panel */}
                <div className="lg:col-span-5 relative bg-gradient-to-b from-[#121214] via-[#1B1713] to-[#291B0E] text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
                    <div className="pointer-events-none absolute -right-14 -top-14 w-60 h-60 rounded-full bg-[#FF8800]/20 blur-2xl" />

                    <div className="relative space-y-6">
                        {/* Custom 'S' Logo + Sahebaz Editz */}
                        <Link to="/" className="inline-flex items-center gap-3 group">
                            <div className="w-9 h-9 flex items-center justify-center">
                                <svg
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-full h-full"
                                >
                                    <defs>
                                        <linearGradient id="registerSahebazGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#FFB800" />
                                            <stop offset="100%" stopColor="#FF7A00" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M27.5 12.5C27.5 9.5 24.5 7.5 20 7.5C15.5 7.5 12.5 9.8 12.5 13C12.5 16.5 16 18 20.5 19.2C25.5 20.5 28.5 22.3 28.5 26.5C28.5 30.2 25 32.5 19.8 32.5C14.8 32.5 11.5 30 11.5 26.5"
                                        stroke="url(#registerSahebazGrad)"
                                        strokeWidth="4.5"
                                        strokeLinecap="round"
                                    />
                                    <circle cx="20" cy="20" r="2.2" fill="#FFFFFF" />
                                </svg>
                            </div>
                            <span className="text-xl font-extrabold tracking-tight text-white">
                                Sahebaz Editz
                            </span>
                        </Link>

                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-xs font-extrabold uppercase tracking-wider text-[#FFB800]">
                            <Sparkles size={13} />
                            <span>Join Studio Community</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                            Create Your <span className="text-[#FFA800]">Creator</span> Account
                        </h2>

                        <p className="text-sm font-medium text-amber-100/75 leading-relaxed">
                            Sign up to collaborate on video edits, request custom cuts, and stay
                            updated with your project workflow.
                        </p>
                    </div>

                    <div className="relative mt-10 pt-6 border-t border-white/10 flex items-center gap-3 text-xs font-semibold text-amber-100/80">
                        <ShieldCheck size={18} className="text-[#FFA800] shrink-0" />
                        <span>Fast onboarding &bull; Create &bull; Edit &bull; Inspire</span>
                    </div>
                </div>

                {/* Right Register Form Panel */}
                <div className="lg:col-span-7 p-8 sm:p-10 lg:p-11 flex flex-col justify-center bg-gradient-to-b from-white to-[#FFFDF9]">
                    <div className="max-w-md w-full mx-auto">
                        <h1 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                            Create Account
                        </h1>
                        <p className="mt-1.5 text-sm font-medium text-gray-600">
                            Fill in your details below to register.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                            {/* Full Name */}
                            <div>
                                <label
                                    htmlFor="register-name"
                                    className="block text-sm font-bold text-gray-800 mb-1"
                                >
                                    Full Name *
                                </label>
                                <div className="relative">
                                    <User
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-700/70"
                                    />
                                    <input
                                        id="register-name"
                                        name="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="register-email"
                                    className="block text-sm font-bold text-gray-800 mb-1"
                                >
                                    Email Address *
                                </label>
                                <div className="relative">
                                    <Mail
                                        size={17}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-700/70"
                                    />
                                    <input
                                        id="register-email"
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Password & Confirm Password */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <div>
                                    <label
                                        htmlFor="register-password"
                                        className="block text-sm font-bold text-gray-800 mb-1"
                                    >
                                        Password *
                                    </label>
                                    <div className="relative">
                                        <Lock
                                            size={17}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-700/70"
                                        />
                                        <input
                                            id="register-password"
                                            name="password"
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Min 6 characters"
                                            className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900"
                                        >
                                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="register-confirm-password"
                                        className="block text-sm font-bold text-gray-800 mb-1"
                                    >
                                        Confirm Password *
                                    </label>
                                    <div className="relative">
                                        <Lock
                                            size={17}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-700/70"
                                        />
                                        <input
                                            id="register-confirm-password"
                                            name="confirmPassword"
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            required
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Re-enter password"
                                            className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900"
                                        >
                                            {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Terms Checkbox */}
                            <div className="pt-0.5">
                                <label className="inline-flex items-start gap-2.5 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        name="agreeTerms"
                                        checked={formData.agreeTerms}
                                        onChange={handleChange}
                                        className="mt-0.5 w-4 h-4 rounded border-amber-300 text-[#FF7A00] focus:ring-[#FF8C00]"
                                    />
                                    <span className="text-xs font-semibold text-gray-700 leading-relaxed">
                                        I agree to the{' '}
                                        <Link
                                            to="/privacy-policy"
                                            className="font-bold text-[#D96000] hover:underline"
                                        >
                                            Privacy Policy
                                        </Link>{' '}
                                        and terms of Sahebaz Editz.
                                    </span>
                                </label>
                            </div>

                            {/* Error / Success Feedback */}
                            {errorMessage && (
                                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs sm:text-sm font-bold text-red-700">
                                    {errorMessage}
                                </div>
                            )}

                            {successMessage && (
                                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-800">
                                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                                    <span>{successMessage}</span>
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] hover:from-[#FF9100] hover:to-[#E66400] shadow-[0_8px_24px_rgba(255,136,0,0.35)] transition-all duration-200 active:scale-[0.99]"
                            >
                                <span>Register</span>
                                <ArrowRight size={18} strokeWidth={2.5} />
                            </button>
                        </form>

                        {/* Footer Link to Login */}
                        <div className="mt-6 pt-5 border-t border-amber-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-gray-600">
                            <span onClick={() => navigate("/login")} className="cursor-pointer">
                                Already have an account?
                            </span>
                            <Link
                                to="/login"
                                className="font-extrabold text-[#D96000] hover:text-[#FF7A00] transition-colors"
                            >
                                Sign In Here
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default RegisterPage;