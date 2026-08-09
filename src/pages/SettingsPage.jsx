import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { seedTestData, clearTestData } from '../utils/seedData'
import { FiSun, FiMoon, FiMonitor, FiGlobe, FiDownload, FiUpload, FiTrash2, FiDatabase, FiRefreshCw } from 'react-icons/fi'
import './SettingsPage.css'

export default function SettingsPage() {
    const { t, i18n } = useTranslation()
    const { theme, setTheme } = useTheme()
    const { logout } = useAuth()

    const handleSeedData = () => {
        seedTestData()
        alert('✅ 3 demo reports added! Navigate to the Dashboard or Reports page to see them.')
    }

    const handleClearData = () => {
        clearTestData()
        alert('🗑️ All report data cleared from local storage.')
    }

    const handleExportData = () => {
        const data = localStorage.getItem('medvault_reports') || '[]'
        const blob = new Blob([data], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `medvault_backup_${new Date().toISOString().split('T')[0]}.json`
        a.click()
        URL.revokeObjectURL(url)
    }

    const handleImportData = (e) => {
        const file = e.target.files[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = (event) => {
            try {
                const parsed = JSON.parse(event.target.result)
                if (Array.isArray(parsed)) {
                    localStorage.setItem('medvault_reports', JSON.stringify(parsed))
                    alert('✅ Data imported successfully!')
                    window.location.reload()
                } else {
                    alert('❌ Invalid backup format. Must be a JSON array of reports.')
                }
            } catch (err) {
                alert('❌ Failed to parse JSON file.')
            }
        }
        reader.readAsText(file)
    }

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang)
        localStorage.setItem('medvault-lang', lang)
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title animate-fade-in-up">{t('settings.title')}</h1>
            </div>

            {/* Appearance */}
            <div className="settings-section card animate-fade-in-up delay-1">
                <h3 className="settings-section-title">{t('settings.appearance')}</h3>

                <div className="settings-row">
                    <div className="settings-row-info">
                        <span className="settings-row-label">{t('settings.theme')}</span>
                    </div>
                    <div className="theme-toggle-group">
                        <button
                            className={`theme-btn ${theme === 'light' ? 'theme-btn--active' : ''}`}
                            onClick={() => setTheme('light')}
                        >
                            <FiSun /> {t('settings.light')}
                        </button>
                        <button
                            className={`theme-btn ${theme === 'dark' ? 'theme-btn--active' : ''}`}
                            onClick={() => setTheme('dark')}
                        >
                            <FiMoon /> {t('settings.dark')}
                        </button>
                        <button
                            className={`theme-btn ${theme === 'system' ? 'theme-btn--active' : ''}`}
                            onClick={() => setTheme('system')}
                        >
                            <FiMonitor /> {t('settings.system')}
                        </button>
                    </div>
                </div>

                <div className="settings-row">
                    <div className="settings-row-info">
                        <span className="settings-row-label">{t('settings.language')}</span>
                    </div>
                    <div className="theme-toggle-group">
                        <button
                            className={`theme-btn ${i18n.language === 'en' ? 'theme-btn--active' : ''}`}
                            onClick={() => changeLanguage('en')}
                        >
                            <FiGlobe /> {t('settings.english')}
                        </button>
                        <button
                            className={`theme-btn ${i18n.language === 'hi' ? 'theme-btn--active' : ''}`}
                            onClick={() => changeLanguage('hi')}
                        >
                            <FiGlobe /> {t('settings.hindi')}
                        </button>
                    </div>
                </div>
            </div>

            {/* Demo / Test Data */}
            <div className="settings-section card animate-fade-in-up delay-2">
                <h3 className="settings-section-title">Demo Data</h3>

                <div className="settings-row">
                    <div className="settings-row-info">
                        <span className="settings-row-label">Seed Test Reports</span>
                        <span className="settings-row-desc">Populate 3 realistic demo patient reports for testing the dashboard and charts</span>
                    </div>
                    <button className="btn btn-primary" onClick={handleSeedData}>
                        <FiDatabase /> Seed Data
                    </button>
                </div>

                <div className="settings-row">
                    <div className="settings-row-info">
                        <span className="settings-row-label">Clear All Reports</span>
                        <span className="settings-row-desc">Remove all reports from local storage (cannot be undone)</span>
                    </div>
                    <button className="btn btn-secondary" onClick={handleClearData}>
                        <FiRefreshCw /> Clear Data
                    </button>
                </div>
            </div>

            {/* Data Management */}
            <div className="settings-section card animate-fade-in-up delay-2">
                <h3 className="settings-section-title">{t('settings.dataManagement')}</h3>

                <div className="settings-row">
                    <div className="settings-row-info">
                        <span className="settings-row-label">{t('settings.exportData')}</span>
                        <span className="settings-row-desc">Download all your reports and data as JSON</span>
                    </div>
                    <button className="btn btn-secondary" onClick={handleExportData}>
                        <FiDownload /> Export
                    </button>
                </div>

                <div className="settings-row">
                    <div className="settings-row-info">
                        <span className="settings-row-label">{t('settings.importData')}</span>
                        <span className="settings-row-desc">Import data from a JSON backup</span>
                    </div>
                    <input
                        type="file"
                        id="importAuth"
                        style={{ display: 'none' }}
                        accept=".json"
                        onChange={handleImportData}
                    />
                    <label htmlFor="importAuth" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <FiUpload /> Import
                    </label>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="settings-section card settings-danger-zone animate-fade-in-up delay-3">
                <h3 className="settings-section-title" style={{ color: 'var(--danger-500)' }}>
                    {t('settings.dangerZone')}
                </h3>

                <div className="settings-row">
                    <div className="settings-row-info">
                        <span className="settings-row-label">Sign Out</span>
                        <span className="settings-row-desc">Log out of your MedVault account</span>
                    </div>
                    <button className="btn btn-secondary" onClick={logout}>
                        Log Out
                    </button>
                </div>

                <div className="settings-row">
                    <div className="settings-row-info">
                        <span className="settings-row-label">{t('settings.deleteAccount')}</span>
                        <span className="settings-row-desc">Permanently delete your account and all data. This cannot be undone.</span>
                    </div>
                    <button className="btn btn-danger">
                        <FiTrash2 /> Delete
                    </button>
                </div>
            </div>
        </div>
    )
}
