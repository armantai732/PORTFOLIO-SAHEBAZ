
import React, { useState } from "react";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Sparkles,
    CheckCircle2,
    ShieldCheck,
    Loader2,
    AlertCircle,
} from "lucide-react";

import { loginUser } from "../../api";
import { useNavigate, Link } from "react-router-dom";

const LoginPage = ({ onBackToHome, onSwitchToRegister }) => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        rememberMe: true,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setErrorMessage("");
        setSuccessMessage("");

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) return;

        setErrorMessage("");
        setSuccessMessage("");

        if (!formData.email.trim() || !formData.password) {
            setErrorMessage("Please enter email and password.");
            return;
        }

        setIsSubmitting(true);

        try {
            const data = await loginUser({
                email: formData.email.trim(),
                password: formData.password,
            });

            const userObj = data?.user || {};
            const token = data?.token || data?.accessToken || "";
            const role = userObj?.role || data?.role || "user";

            if (!token) {
                throw new Error("Login token not received from server.");
            }

            // Save login details
            localStorage.setItem("token", token);
            localStorage.setItem("role", role);

            localStorage.setItem(
                "user",
                JSON.stringify({
                    ...userObj,
                    role,
                    token,
                })
            );

            const isAdmin = String(role).toLowerCase() === "admin";

            setSuccessMessage(
                `Welcome back ${userObj?.username || "User"}! Login successful. Redirecting...`
            );

            setTimeout(() => {
                if (isAdmin) {
                    navigate("/dashboard");
                } else {
                    navigate("/");
                }
            }, 500);

        } catch (error) {
            if (error.status === 403 || error.blocked) {
                setErrorMessage(
                    error.message ||
                    "Your account has been blocked by admin. Please contact administrator."
                );
            } else {
                setErrorMessage(
                    error.message || "Invalid email or password."
                );
            }

            setIsSubmitting(false);
        }
    };

    return (
        <section className="relative min-h-[calc(100vh-5rem)] bg-gradient-to-br from-[#FBF5EC] via-[#FFFDF9] to-[#F7E0BE] py-12 sm:py-16 px-6 lg:px-10 flex items-center justify-center overflow-hidden">

            {/* Background effects */}
            <div className="pointer-events-none absolute -top-20 -right-12 w-96 h-96 rounded-full bg-gradient-to-tr from-[#FF9800]/20 via-[#FFCA6B]/25 to-transparent blur-3xl" />

            <div className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#FFD99B]/35 blur-3xl" />

            <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white/95 backdrop-blur-md border border-amber-200/80 shadow-[0_24px_60px_rgba(24,24,27,0.1)]">

                {/* Left Brand Panel */}
                <div className="lg:col-span-5 relative bg-gradient-to-b from-[#121214] via-[#1B1713] to-[#291B0E] text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden">

                    <div className="pointer-events-none absolute -right-14 -top-14 w-60 h-60 rounded-full bg-[#FF8800]/20 blur-2xl" />

                    <div className="relative space-y-6">

                        <Link
                            to="/"
                            onClick={onBackToHome}
                            className="inline-flex items-center gap-3 group"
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
                                            id="loginSahebazGrad"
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
                                        stroke="url(#loginSahebazGrad)"
                                        strokeWidth="4.5"
                                        strokeLinecap="round"
                                    />

                                    <circle
                                        cx="20"
                                        cy="20"
                                        r="2.2"
                                        fill="#FFFFFF"
                                    />
                                </svg>
                            </div>

                            <span className="text-xl font-extrabold tracking-tight text-white">
                                Sahebaz Editz
                            </span>
                        </Link>

                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-xs font-extrabold uppercase tracking-wider text-[#FFB800]">
                            <Sparkles size={13} />
                            <span>Creator &amp; Client Portal</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                            Welcome Back to Your{" "}
                            <span className="text-[#FFA800]">
                                Editing
                            </span>{" "}
                            Workspace
                        </h2>

                        <p className="text-sm font-medium text-amber-100/75 leading-relaxed">
                            Track project updates, share feedback on cuts, and manage your custom
                            video edits in one place.
                        </p>
                    </div>

                    <div className="relative mt-10 pt-6 border-t border-white/10 flex items-center gap-3 text-xs font-semibold text-amber-100/80">
                        <ShieldCheck size={18} className="text-[#FFA800] shrink-0" />
                        <span>
                            Protected workspace access • Create • Edit • Inspire
                        </span>
                    </div>
                </div>

                {/* Right Login Form */}
                <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center bg-gradient-to-b from-white to-[#FFFDF9]">

                    <div className="max-w-md w-full mx-auto">

                        <h1 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                            Sign In
                        </h1>

                        <p className="mt-1.5 text-sm font-medium text-gray-600">
                            Enter your credentials to access your account.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-7 space-y-5">

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="login-email"
                                    className="block text-sm font-bold text-gray-800 mb-1.5"
                                >
                                    Email Address
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-700/70"
                                    />

                                    <input
                                        id="login-email"
                                        name="email"
                                        type="email"
                                        required
                                        disabled={isSubmitting}
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors disabled:opacity-70"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label
                                        htmlFor="login-password"
                                        className="block text-sm font-bold text-gray-800"
                                    >
                                        Password
                                    </label>

                                    <button
                                        type="button"
                                        disabled={isSubmitting}
                                        onClick={() => {
                                            setErrorMessage(
                                                "Password reset is not configured yet."
                                            );
                                            setSuccessMessage("");
                                        }}
                                        className="text-xs font-bold text-[#D96000] hover:text-[#FF7A00] transition-colors disabled:opacity-60"
                                    >
                                        Forgot password?
                                    </button>
                                </div>

                                <div className="relative">
                                    <Lock
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-700/70"
                                    />

                                    <input
                                        id="login-password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        disabled={isSubmitting}
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-[#FDFBF8] border border-amber-200/80 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF8C00] focus:bg-white transition-colors disabled:opacity-70"
                                    />

                                    <button
                                        type="button"
                                        disabled={isSubmitting}
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-900 transition-colors disabled:opacity-60"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className="flex items-center justify-between">
                                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        name="rememberMe"
                                        disabled={isSubmitting}
                                        checked={formData.rememberMe}
                                        onChange={handleChange}
                                        className="w-4 h-4 rounded border-amber-300 text-[#FF7A00] focus:ring-[#FF8C00]"
                                    />

                                    <span className="text-xs sm:text-sm font-semibold text-gray-700">
                                        Remember me on this device
                                    </span>
                                </label>
                            </div>

                            {/* Error Alert */}
                            {errorMessage && (
                                <div
                                    role="alert"
                                    className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-bold text-red-700"
                                >
                                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            {/* Success Alert */}
                            {successMessage && (
                                <div
                                    role="status"
                                    className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-800"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="text-emerald-600 shrink-0"
                                    />
                                    <span>{successMessage}</span>
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#FFA000] to-[#FF7300] hover:from-[#FF9100] hover:to-[#E66400] shadow-[0_8px_24px_rgba(255,136,0,0.35)] transition-all duration-200 active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 size={19} className="animate-spin" />
                                        <span>Logging in...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Login</span>
                                        <ArrowRight size={18} strokeWidth={2.5} />
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Register Link */}
                        <div className="mt-7 pt-5 border-t border-amber-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-gray-600">

                            <span
                                onClick={() => !isSubmitting && navigate("/register")}
                                className="cursor-pointer"
                            >
                                Don&apos;t have an account?
                            </span>

                            <button
                                type="button"
                                disabled={isSubmitting}
                                onClick={() => {
                                    if (onSwitchToRegister) {
                                        onSwitchToRegister();
                                    } else {
                                        navigate("/register");
                                    }
                                }}
                                className="font-extrabold text-[#D96000] hover:text-[#FF7A00] transition-colors disabled:opacity-60"
                            >
                                Create Account
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default LoginPage;