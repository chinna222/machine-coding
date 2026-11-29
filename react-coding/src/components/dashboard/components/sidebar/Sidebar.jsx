import {
    LayoutDashboard,
    Package,
    Settings,
} from 'lucide-react';

import styles from './sidebar.module.css';

export default function Sidebar({ isSidebarCollapsed, isMobileMenuOpen }) {
    console.log("check", isSidebarCollapsed)
    return (
        <aside className={`${styles.sidebar} ${isSidebarCollapsed ? styles.collapsed : ''}`}>
            <nav className={styles.navigation} aria-label="Main navigation">
                <a href="#dashboard" className={styles.navItem}>
                    <LayoutDashboard size={20} />
                    <span className={styles.navLabel}>Dashboard</span>
                </a>

                <a href="#products" className={styles.navItem}>
                    <Package size={20} />
                    <span className={styles.navLabel}>Products</span>
                </a>

                <a href="#settings" className={`${styles.navItem} ${styles.active}`}>
                    <Settings size={20} />
                    <span className={styles.navLabel}>Settings</span>
                </a>
            </nav>
        </aside>
    );
}