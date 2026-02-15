'use client';

import { motion } from 'framer-motion';
import {
    TrendingUp,
    Users,
    Briefcase,
    CheckCircle,
    Clock,
    ArrowUpRight
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import ActivityChart from '@/components/dashboard/ActivityChart';

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

export default function DashboardPage() {
    return (
        <motion.div
            className="flex flex-col gap-8 w-full max-w-7xl mx-auto"
            variants={container}
            initial="hidden"
            animate="show"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">
                        Dashboard Overview
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Welcome back, ready to accelerate your career?
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="btn btn-secondary text-sm">
                        <Clock size={16} className="mr-2" /> History
                    </button>
                    <button className="btn btn-primary text-sm">
                        <ArrowUpRight size={16} className="mr-2" /> New Application
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <GlassCard className="p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <TrendingUp size={80} className="text-primary" />
                    </div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-xl bg-primary/10 text-primary">
                            <TrendingUp size={24} />
                        </div>
                        <span className="text-xs font-medium text-emerald-600 flex items-center bg-emerald-100 px-2 py-1 rounded-full">
                            +12% <ArrowUpRight size={12} className="ml-1" />
                        </span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">85/100</h3>
                    <p className="text-sm text-muted-foreground">Resume Score</p>
                </GlassCard>

                <GlassCard className="p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Briefcase size={80} className="text-blue-600" />
                    </div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                            <Briefcase size={24} />
                        </div>
                        <span className="text-xs font-medium text-emerald-600 flex items-center bg-emerald-100 px-2 py-1 rounded-full">
                            +3 <ArrowUpRight size={12} className="ml-1" />
                        </span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">12 Active</h3>
                    <p className="text-sm text-muted-foreground">Job Applications</p>
                </GlassCard>

                <GlassCard className="p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <CheckCircle size={80} className="text-emerald-600" />
                    </div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-xl bg-emerald-100 text-emerald-600">
                            <CheckCircle size={24} />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground flex items-center bg-gray-100 px-2 py-1 rounded-full">
                            Last: System Design
                        </span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">Passed</h3>
                    <p className="text-sm text-muted-foreground">Recent Interview</p>
                </GlassCard>

                <GlassCard className="p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Users size={80} className="text-orange-600" />
                    </div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-xl bg-orange-100 text-orange-600">
                            <Users size={24} />
                        </div>
                        <span className="text-xs font-medium text-orange-600 flex items-center bg-orange-100 px-2 py-1 rounded-full">
                            15 Days Left
                        </span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">Pro Plan</h3>
                    <p className="text-sm text-muted-foreground">Subscription Status</p>
                </GlassCard>
            </div>

            {/* Charts & Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart */}
                <div className="lg:col-span-2">
                    <GlassCard className="p-6 h-full">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold text-foreground">Application Analytics</h3>
                            <select className="bg-white border border-gray-200 rounded-lg text-xs p-2 outline-none focus:border-primary text-muted-foreground shadow-sm">
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                        <div className="h-[300px] w-full mt-4">
                            <ActivityChart />
                        </div>
                    </GlassCard>
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-1">
                    <GlassCard className="p-6 h-full">
                        <h3 className="text-lg font-semibold text-foreground mb-6">Recent Activity</h3>
                        <div className="relative border-l border-gray-200 ml-3 space-y-8">

                            <div className="relative pl-6">
                                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-white"></div>
                                <p className="text-sm text-muted-foreground mb-1">Today, 10:23 AM</p>
                                <p className="font-medium text-foreground">Updated Resume</p>
                                <p className="text-xs text-muted-foreground mt-1">Added 2 new skills to "Software Engineer v2"</p>
                            </div>

                            <div className="relative pl-6">
                                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-white"></div>
                                <p className="text-sm text-muted-foreground mb-1">Yesterday, 4:00 PM</p>
                                <p className="font-medium text-foreground">Mock Interview Completed</p>
                                <p className="text-xs text-muted-foreground mt-1">Score: 8.5/10 in React Advanced</p>
                            </div>

                            <div className="relative pl-6">
                                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-white"></div>
                                <p className="text-sm text-muted-foreground mb-1">2 Days ago</p>
                                <p className="font-medium text-foreground">Applied to Tech Corp</p>
                                <p className="text-xs text-muted-foreground mt-1">Role: Senior Frontend Developer</p>
                            </div>

                        </div>

                        <button className="w-full mt-8 py-2 text-xs text-center text-muted-foreground hover:text-primary transition-colors border-t border-gray-100">
                            View All Activity
                        </button>
                    </GlassCard>
                </div>
            </div>
        </motion.div>
    );
}
