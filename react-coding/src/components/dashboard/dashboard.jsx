import React, { useState } from 'react'
import Header from './components/Header/Header'
import styles from './dashboard.module.css'
import ProductGrid from './components/ProductGrid/ProductGrid'
import Sidebar from './components/sidebar/Sidebar'
function Dashboard() {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <div className={styles.dashboard}>
            <Header
                isSidebarCollapsed={isSidebarCollapsed}
                setIsSidebarCollapsed={setIsSidebarCollapsed}
            />
            <div className={styles.body}>
                <Sidebar
                    isSidebarCollapsed={isSidebarCollapsed}
                    isMobileMenuOpen={isMobileMenuOpen}
                />
                <main className={styles.main}>
                    <ProductGrid />
                </main>
            </div>
        </div>
    )
}

export default Dashboard