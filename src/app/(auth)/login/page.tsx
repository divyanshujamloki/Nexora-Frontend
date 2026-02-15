'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Github, Chrome, CheckCircle2 } from 'lucide-react';
import LoginIllustration from '@/components/ui/LoginIllustration';

export default function LoginPage() {
    return (
        <div className="flex min-h-screen w-full bg-white font-sans text-slate-900">
            {/* Left Side - Form */}
            <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-24 bg-white relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-[440px] mx-auto"
                >
                    <div className="mb-10">
                        <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-sm border border-blue-100">
                            <CheckCircle2 size={24} />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back!</h1>
                        <p className="text-slate-500">Sign in to access your dashboard and continue optimizing your career.</p>
                    </div>

                    <form className="flex flex-col gap-5">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-white border border-slate-200 text-slate-900 p-3 pl-10 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-slate-400 shadow-sm"
                                    placeholder="Enter your email"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-semibold text-slate-700">Password</label>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-white border border-slate-200 text-slate-900 p-3 pl-10 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-slate-400 shadow-sm"
                                    placeholder="Enter your password"
                                />
                            </div>
                            <div className="flex justify-end mt-1">
                                <Link href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                                    Forgot Password?
                                </Link>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-lg font-semibold shadow-lg shadow-blue-500/20 transition-all duration-200 flex items-center justify-center gap-2"
                        >
                            <LogIn size={18} /> Sign In
                        </button>
                    </form>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-100"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-3 text-slate-400 font-medium">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-2 border border-slate-200 bg-white p-2.5 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700 shadow-sm">
                            <Chrome size={18} /> Google
                        </button>
                        <button className="flex items-center justify-center gap-2 border border-slate-200 bg-white p-2.5 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700 shadow-sm">
                            <Github size={18} /> GitHub
                        </button>
                    </div>

                    <p className="mt-8 text-center text-sm text-slate-500">
                        Don't have an account? <Link href="/signup" className="text-blue-600 font-semibold hover:underline">Sign Up</Link>
                    </p>
                </motion.div>

                {/* Footer Copyright */}
                <div className="absolute bottom-6 left-0 right-0 text-center text-xs text-slate-400">
                    &copy; 2026 Nexora Inc.
                </div>
            </div>

            {/* Right Side - Illustration Showcase */}
            <div className="hidden lg:flex flex-1 bg-slate-900 relative overflow-hidden flex-col justify-center items-center text-white">
                {/* Background Gradients */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900 via-[#0f172a] to-slate-950 z-0">
                    <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px]"></div>
                </div>

                <div className="relative z-10 w-full max-w-xl px-8 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="mb-10 w-full"
                    >
                        <LoginIllustration />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-4 tracking-tight">
                            Accelerate Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Tech Career Journey</span>
                        </h2>

                        <p className="text-lg text-slate-300 max-w-md mx-auto mb-8 font-light leading-relaxed">
                            Join thousands of developers using Nexora to build resumes, practice interviews, and land top-tier jobs.
                        </p>

                        <div className="flex justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                            <div className="h-6 w-24 bg-white/20 rounded"></div>
                            <div className="h-6 w-24 bg-white/20 rounded"></div>
                            <div className="h-6 w-24 bg-white/20 rounded"></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
