'use client';

import { motion } from 'framer-motion';

export default function LoginIllustration() {
    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <svg
                viewBox="0 0 800 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto max-w-lg opacity-90"
            >
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#8b5cf6', stopOpacity: 1 }} />
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="10" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {/* Floating Elements Animation */}
                <motion.g
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Main Dashboard Panel */}
                    <rect x="150" y="100" width="500" height="350" rx="20" fill="rgba(255,255,255,0.05)" stroke="url(#grad1)" strokeWidth="2" />

                    {/* Header Bar */}
                    <rect x="170" y="120" width="460" height="40" rx="10" fill="rgba(255,255,255,0.1)" />
                    <circle cx="200" cy="140" r="6" fill="#ef4444" />
                    <circle cx="220" cy="140" r="6" fill="#f59e0b" />
                    <circle cx="240" cy="140" r="6" fill="#22c55e" />

                    {/* Sidebar */}
                    <rect x="170" y="180" width="100" height="250" rx="10" fill="rgba(255,255,255,0.05)" />
                    <rect x="185" y="200" width="70" height="10" rx="5" fill="rgba(255,255,255,0.2)" />
                    <rect x="185" y="230" width="70" height="10" rx="5" fill="rgba(255,255,255,0.2)" />
                    <rect x="185" y="260" width="70" height="10" rx="5" fill="rgba(255,255,255,0.2)" />

                    {/* Content Area - Charts */}
                    <motion.g
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                    >
                        <path d="M300 350 L350 300 L400 320 L450 250 L500 280 L550 200" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" fill="none" filter="url(#glow)" />
                        <path d="M300 350 L550 350 L550 200" fill="url(#grad1)" fillOpacity="0.1" />
                    </motion.g>

                    {/* Data Cards */}
                    <rect x="300" y="180" width="120" height="80" rx="10" fill="rgba(59, 130, 246, 0.1)" stroke="rgba(59, 130, 246, 0.3)" />
                    <rect x="440" y="180" width="120" height="80" rx="10" fill="rgba(16, 185, 129, 0.1)" stroke="rgba(16, 185, 129, 0.3)" />

                    {/* Floating UI Elements */}
                    <motion.circle
                        cx="630" cy="150" r="40"
                        fill="url(#grad1)"
                        opacity="0.2"
                        animate={{ y: [-10, 10, -10] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    />

                    <motion.rect
                        x="100" y="350" width="80" height="80" rx="16"
                        fill="rgba(255,255,255,0.1)"
                        backdropFilter="blur(10px)"
                        stroke="rgba(255,255,255,0.2)"
                        animate={{ y: [10, -10, 10], rotate: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                    />
                </motion.g>
            </svg>
        </div>
    );
}
