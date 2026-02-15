import Sidebar from '@/components/layout/Sidebar';
import styles from '@/components/layout/Layout.module.css';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <Sidebar />
            <main className={styles.dashboardMain}>
                {/* We can add a top Header here if needed for user profile etc */}
                <header className={styles.header}>
                    <div className="flex gap-4 items-center">
                        <span>User Profile</span>
                        <button className="btn btn-secondary">Logout</button>
                    </div>
                </header>
                <div className={styles.content}>
                    {children}
                </div>
            </main>
        </>
    );
}
