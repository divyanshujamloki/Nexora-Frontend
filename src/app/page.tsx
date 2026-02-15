'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Rocket, Code, Layout, ArrowRight } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center overflow-hidden relative bg-white">
      {/* Background Decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-blue-100 rounded-full blur-[120px] opacity-70 animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-indigo-100 rounded-full blur-[100px] opacity-70"></div>
      </div>

      <div className="z-10 max-w-5xl w-full flex flex-col items-center gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-medium text-primary mb-6 shadow-sm">
            <Rocket size={14} />
            <span>v2.0 Now Available</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground pb-4 leading-tight">
            Accelerate Your <br />
            <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Tech Career</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4 px-4 leading-relaxed">
            The ultimate platform to build resumes, practice interviews, and land your dream job at top tech companies.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <Link href="/login" className="btn btn-primary text-base px-8 py-3 shadow-lg shadow-blue-500/20">
            Get Started <ArrowRight size={18} className="ml-2" />
          </Link>
          <Link href="/dashboard" className="btn btn-secondary text-base px-8 py-3 bg-white hover:bg-gray-50 text-foreground border-gray-200">
            Demo Dashboard
          </Link>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left w-full px-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassCard className="p-8 bg-white/60 border-white/60 shadow-lg hover:shadow-xl transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-5 shadow-sm">
              <Layout size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-foreground">Resume Builder</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">AI-powered resume optimization tailored specifically for tech roles and ATS systems.</p>
          </GlassCard>

          <GlassCard className="p-8 bg-white/60 border-white/60 shadow-lg hover:shadow-xl transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-5 shadow-sm">
              <Code size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-foreground">Mock Interviews</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">Practice coding and system design interviews with real-time feedback and hints.</p>
          </GlassCard>

          <GlassCard className="p-8 bg-white/60 border-white/60 shadow-lg hover:shadow-xl transition-shadow">
            <div className="h-12 w-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-5 shadow-sm">
              <Rocket size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-foreground">Job Tracking</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">Organize your applications, set reminders, and never miss a follow-up email.</p>
          </GlassCard>
        </motion.div>
      </div>
    </main>
  );
}
