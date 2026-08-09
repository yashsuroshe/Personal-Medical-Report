import { useTranslation } from 'react-i18next'
import { useTheme } from '../../context/ThemeContext'
import { FiSun, FiMoon, FiMonitor, FiMenu, FiGlobe, FiBell, FiUser } from 'react-icons/fi'
import './Header.css'

export default function Header({ onMenuClick, sidebarCollapsed }) {
    const { t, i18n } = useTranslation()
    const { theme, setTheme, resolvedTheme } = useTheme()

    const cycleTheme = () => {
        const order = ['light', 'dark', 'system']
        const idx = order.indexOf(theme)
        setTheme(order[(idx + 1) % order.length])
    }

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'hi' : 'en'
        i18n.changeLanguage(newLang)
        localStorage.setItem('medvault-lang', newLang)
    }

    const themeIcon = theme === 'light' ? <FiSun /> :
        theme === 'dark' ? <FiMoon /> :
            <FiMonitor />

    const themeLabel = theme === 'light' ? t('settings.light') :
        theme === 'dark' ? t('settings.dark') :
            t('settings.system')

    return (
        <header className={`app-header ${sidebarCollapsed ? 'header--sidebar-collapsed' : ''}`}>
            <div className="header-left">
                <button className="header-menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
                    <FiMenu />
                </button>
            </div>

            <div className="header-right">
                {/* Language Toggle */}
                <button
                    className="header-action-btn tooltip"
                    data-tooltip={i18n.language === 'en' ? 'हिन्दी' : 'English'}
                    onClick={toggleLanguage}
                    aria-label="Toggle language"
                >
                    <FiGlobe />
                    <span className="header-action-label">{i18n.language.toUpperCase()}</span>
                </button>

                {/* Theme Toggle */}
                <button
                    className="header-action-btn tooltip"
                    data-tooltip={themeLabel}
                    onClick={cycleTheme}
                    aria-label="Toggle theme"
                >
                    {themeIcon}
                </button>

                {/* Notifications */}
                <button className="header-action-btn tooltip" data-tooltip={t('settings.notifications')} aria-label="Notifications">
                    <FiBell />
                    <span className="header-notification-dot"></span>
                </button>

                {/* User Avatar */}
                <button className="header-avatar" aria-label="User profile">
                    <FiUser />
                </button>
            </div>
        </header>
    )
}
