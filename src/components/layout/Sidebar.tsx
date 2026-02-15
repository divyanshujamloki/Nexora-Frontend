'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Layout.module.css';
import {
    LayoutDashboard,
    FileText,
    Video,
    Briefcase,
    DollarSign,
    Hexagon
} from 'lucide-react';

const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Resume Builder', href: '/resume', icon: FileText },
    { name: 'Interview Session', href: '/interview', icon: Video },
    { name: 'Job Monitor', href: '/monitor', icon: Briefcase },
    { name: 'Payroll', href: '/payroll', icon: DollarSign },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <Hexagon className="text-primary" size={32} />
                <Link href="/">Nexora</Link>
            </div>

            <nav className={styles.nav}>
                <h3 className="text-xs uppercase text-muted-foreground font-bold tracking-wider px-4 mb-2 opacity-50">Menu</h3>
                {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                        >
                            <Icon size={20} className={isActive ? 'text-primary' : 'text-muted-foreground'} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto px-4 py-6 border-t border-border/10">
                <div className="glass p-4 rounded-xl">
                    <p className="text-xs text-muted-foreground mb-2">Pro Plan Active</p>
                    <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-3/4 rounded-full"></div>
                    </div>
                    <p className="text-[10px] text-right mt-1 text-primary">75% Usage</p>
                </div>
            </div>
        </aside>
    );
}

