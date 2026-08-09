import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
    FiActivity, FiFilePlus, FiHeart, FiTrendingUp,
    FiDroplet, FiThermometer, FiWind, FiAlertCircle
} from 'react-icons/fi'
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import './DashboardPage.css'
import { getBPStatus } from '../utils/calculations'

export default function DashboardPage() {
    const { t } = useTranslation()
    const [reports, setReports] = useState([])
    const [latestReport, setLatestReport] = useState(null)

    useEffect(() => {
        const savedReports = JSON.parse(localStorage.getItem('medvault-reports') || '[]')
        // sort by date descending
        savedReports.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        setReports(savedReports)
        if (savedReports.length > 0) {
            setLatestReport(savedReports[0])
        }
    }, [])

    if (reports.length === 0) {
        return (
            <div className="page-container">
                <div className="page-header">
                    <h1 className="page-title animate-fade-in-up">{t('dashboard.title')}</h1>
                    <p className="page-subtitle animate-fade-in-up delay-1">{t('dashboard.subtitle')}</p>
                </div>

                <div className="dashboard-empty animate-fade-in-up delay-2">
                    <div className="dashboard-empty-illustration">
                        <div className="empty-pulse-ring"></div>
                        <div className="empty-icon">
                            <FiActivity />
                        </div>
                    </div>
                    <h3>{t('dashboard.noReports')}</h3>
                    <p>{t('dashboard.createFirst')}</p>
                    <Link to="/new-report" className="btn btn-primary btn-lg">
                        <FiFilePlus />
                        {t('report.new')}
                    </Link>
                </div>
            </div>
        )
    }

    // Formatting chart data
    const chartData = [...reports].reverse().map(r => ({
        date: new Date(r.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' }),
        score: r.healthScore || 0,
        heartRate: Number(r.heartRate) || null,
        systolic: Number(r.bpSystolic) || null,
        sugar: Number(r.sugarFasting) || null
    }))

    const bpStatus = getBPStatus(latestReport.bpSystolic, latestReport.bpDiastolic)

    return (
        <div className="page-container">
            <div className="page-header flex justify-between items-center">
                <div>
                    <h1 className="page-title animate-fade-in-up">{t('dashboard.title')}</h1>
                    <p className="page-subtitle animate-fade-in-up delay-1">
                        Welcome back, {latestReport.fullName?.split(' ')[0] || 'User'}
                    </p>
                </div>
                <Link to="/new-report" className="btn btn-primary animate-fade-in-up delay-1">
                    <FiFilePlus /> {t('report.new')}
                </Link>
            </div>

            {/* Main Stats Row */}
            <div className="dashboard-stats-row animate-fade-in-up delay-2">
                <div className="card dashboard-main-score">
                    <div className="dashboard-score-content">
                        <div>
                            <h3 style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>Overall Health Score</h3>
                            <div style={{ fontSize: 'var(--text-4xl)', fontWeight: 'var(--font-extrabold)', color: 'var(--primary-600)' }}>
                                {latestReport.healthScore || 0}<span style={{ fontSize: 'var(--text-lg)', color: 'var(--text-tertiary)' }}>/100</span>
                            </div>
                            <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                                Based on your latest report from {new Date(latestReport.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                        {latestReport.healthScore < 70 && (
                            <div className="badge badge-caution">
                                <FiAlertCircle /> Needs Attention
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Grid of Vitals */}
            <div className="dashboard-preview-grid animate-fade-in-up delay-3">
                <div className="vital-card">
                    <div className="vital-card-icon" style={{ background: 'var(--danger-100)', color: 'var(--danger-500)' }}>
                        <FiHeart />
                    </div>
                    <div className="vital-card-info">
                        <span className="vital-card-label">{t('dashboard.heartRate')}</span>
                        <span className="vital-card-value">{latestReport.heartRate || '--'} <small>bpm</small></span>
                    </div>
                </div>
                <div className="vital-card">
                    <div className="vital-card-icon" style={{ background: 'var(--primary-100)', color: 'var(--primary-500)' }}>
                        <FiTrendingUp />
                    </div>
                    <div className="vital-card-info">
                        <span className="vital-card-label">{t('dashboard.bloodPressure')}</span>
                        <span className="vital-card-value">
                            {latestReport.bpSystolic && latestReport.bpDiastolic ? `${latestReport.bpSystolic}/${latestReport.bpDiastolic}` : '--/--'}
                            <small> mmHg</small>
                        </span>
                    </div>
                </div>
                <div className="vital-card">
                    <div className="vital-card-icon" style={{ background: 'var(--secondary-100)', color: 'var(--secondary-500)' }}>
                        <FiWind />
                    </div>
                    <div className="vital-card-info">
                        <span className="vital-card-label">{t('dashboard.spo2')}</span>
                        <span className="vital-card-value">{latestReport.spo2 || '--'} <small>%</small></span>
                    </div>
                </div>
                <div className="vital-card">
                    <div className="vital-card-icon" style={{ background: 'var(--success-100)', color: 'var(--success-500)' }}>
                        <FiDroplet />
                    </div>
                    <div className="vital-card-info">
                        <span className="vital-card-label">{t('dashboard.bloodSugar')}</span>
                        <span className="vital-card-value">{latestReport.sugarFasting || '--'} <small>mg/dL</small></span>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="dashboard-charts-grid animate-fade-in-up delay-4">
                {/* Health Score Trend */}
                <div className="card dashboard-chart-card">
                    <h3 className="chart-title">Health Score Trend</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }} />
                                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)', backgroundColor: 'var(--bg-primary)' }}
                                />
                                <Line type="monotone" dataKey="score" stroke="var(--primary-500)" strokeWidth={3} dot={{ r: 4, fill: 'var(--primary-500)' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Heart Rate & BP Trend */}
                <div className="card dashboard-chart-card">
                    <h3 className="chart-title">Heart Rate Trend</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)', backgroundColor: 'var(--bg-primary)' }}
                                />
                                <Line type="monotone" dataKey="heartRate" name="Heart Rate (bpm)" stroke="var(--danger-500)" strokeWidth={3} dot={{ r: 4, fill: 'var(--danger-500)' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    )
}
