import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
    FiHome, FiActivity, FiFilePlus, FiFileText,
    FiUsers, FiSettings, FiChevronLeft, FiChevronRight,
    FiHeart, FiLogOut
} from 'react-icons/fi'
import './Sidebar.css'

const navItems = [
    { path: '/', icon: FiHome, labelKey: 'nav.home', exact: true },
    { path: '/dashboard', icon: FiActivity, labelKey: 'nav.dashboard' },
    { path: '/new-report', icon: FiFilePlus, labelKey: 'nav.newReport' },
    { path: '/reports', icon: FiFileText, labelKey: 'nav.reports' },
    { path: '/doctor-portal', icon: FiUsers, labelKey: 'nav.doctor' },
    { path: '/settings', icon: FiSettings, labelKey: 'nav.settings' },
]

export default function Sidebar({ collapsed, onToggle }) {
    const { t } = useTranslation()
    const location = useLocation()
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // Close mobile sidebar on route change
    useEffect(() => {
        setMobileOpen(false)
    }, [location.pathname])

    if (isMobile && !mobileOpen) return null

    return (
        <>
            {isMobile && mobileOpen && (
                <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
            )}
            <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${isMobile ? 'sidebar--mobile' : ''}`}>
                {/* Logo */}
                <div className="sidebar-logo">
                    <div className="sidebar-logo-icon">
                        <FiHeart />
                    </div>
                    {!collapsed && (
                        <div className="sidebar-logo-text">
                            <span className="sidebar-logo-name">MedVault</span>
                            <span className="sidebar-logo-ai">AI</span>
                        </div>
                    )}
                </div>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    {navItems.map(({ path, icon: Icon, labelKey, exact }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={exact}
                            className={({ isActive }) =>
                                `sidebar-nav-item ${isActive ? 'sidebar-nav-item--active' : ''}`
                            }
                        >
                            <span className="sidebar-nav-icon">
                                <Icon />
                            </span>
                            {!collapsed && (
                                <span className="sidebar-nav-label">{t(labelKey)}</span>
                            )}
                            {collapsed && (
                                <span className="sidebar-nav-tooltip">{t(labelKey)}</span>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Footer */}
                <div className="sidebar-footer">
                    {!isMobile && (
                        <button className="sidebar-toggle" onClick={onToggle} aria-label="Toggle sidebar">
                            {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
                        </button>
                    )}
                </div>
            </aside>
        </>
    )
}

// Export mobile toggle trigger for Header
export function useMobileSidebar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    return { mobileOpen, setMobileOpen }
}
