import { useState } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { ToastProvider } from './components/common/Toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import NewReportPage from './pages/NewReportPage'
import ReportsPage from './pages/ReportsPage'
import ReportDetailPage from './pages/ReportDetailPage'
import SettingsPage from './pages/SettingsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DoctorPortalPage from './pages/DoctorPortalPage'

// Protected Route Wrapper (Enforces authentication before showing children)
function ProtectedRoute({ children }) {
    const { currentUser } = useAuth()
    const mockBypass = !import.meta.env.VITE_FIREBASE_API_KEY

    if (!currentUser && !mockBypass) {
        return <Navigate to="/login" replace />
    }

    return children
}

function AppLayout({ children }) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false) // Ready to wire to Header later

    return (
        <div className="app-layout">
            <Sidebar
                collapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed(prev => !prev)}
            />
            <Header
                onMenuClick={() => setMobileOpen(prev => !prev)}
                sidebarCollapsed={sidebarCollapsed}
            />
            <main className={`app-main ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
                {children}
            </main>
        </div>
    )
}

export default function App() {
    const location = useLocation()

    // Pages that don't need the sidebar layout
    const isAuthPage = location.pathname === '/login' || location.pathname === '/signup'
    const isLanding = location.pathname === '/'

    return (
        <ThemeProvider>
            <ToastProvider>
                <AuthProvider>
                    {isLanding || isAuthPage ? (
                        <Routes>
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/signup" element={<SignupPage />} />
                        </Routes>
                    ) : (
                        <AppLayout>
                            <Routes>
                                {/* Protected Routes */}
                                <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
                                <Route path="/new-report" element={<ProtectedRoute><NewReportPage /></ProtectedRoute>} />
                                <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
                                <Route path="/report/:id" element={<ProtectedRoute><ReportDetailPage /></ProtectedRoute>} />
                                <Route path="/doctor-portal" element={<ProtectedRoute><DoctorPortalPage /></ProtectedRoute>} />
                                <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
                            </Routes>
                        </AppLayout>
                    )}
                </AuthProvider>
            </ToastProvider>
        </ThemeProvider>
    )
}
