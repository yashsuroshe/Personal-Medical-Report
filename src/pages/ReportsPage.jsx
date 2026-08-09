import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { FiFileText, FiFilePlus, FiChevronRight, FiTrash2, FiClock } from 'react-icons/fi'
import { getBMICategory, getBPStatus } from '../utils/calculations'

export default function ReportsPage() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [reports, setReports] = useState([])

    useEffect(() => {
        const savedReports = JSON.parse(localStorage.getItem('medvault-reports') || '[]')
        savedReports.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        setReports(savedReports)
    }, [])

    const handleDelete = (e, id) => {
        e.stopPropagation()
        if (window.confirm('Are you sure you want to delete this report?')) {
            const updated = reports.filter(r => r.id !== id)
            localStorage.setItem('medvault-reports', JSON.stringify(updated))
            setReports(updated)
        }
    }

    if (reports.length === 0) {
        return (
            <div className="page-container">
                <div className="page-header flex justify-between items-center">
                    <div>
                        <h1 className="page-title animate-fade-in-up">{t('report.list')}</h1>
                        <p className="page-subtitle animate-fade-in-up delay-1">Manage and review all your medical reports</p>
                    </div>
                </div>

                <div className="card animate-fade-in-up delay-2" style={{ padding: 'var(--space-16)', textAlign: 'center' }}>
                    <FiFileText style={{ fontSize: '3rem', color: 'var(--text-tertiary)', marginBottom: '16px' }} />
                    <h3 style={{ marginBottom: '8px' }}>{t('report.noReportsYet')}</h3>
                    <p style={{ color: 'var(--text-tertiary)', marginBottom: '24px' }}>{t('report.startFirst')}</p>
                    <Link to="/new-report" className="btn btn-primary">
                        <FiFilePlus /> {t('report.new')}
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="page-container">
            <div className="page-header flex justify-between items-center">
                <div>
                    <h1 className="page-title animate-fade-in-up">{t('report.list')}</h1>
                    <p className="page-subtitle animate-fade-in-up delay-1">Manage and review all your medical reports</p>
                </div>
                <Link to="/new-report" className="btn btn-primary animate-fade-in-up delay-1">
                    <FiFilePlus /> {t('report.new')}
                </Link>
            </div>

            <div className="reports-list animate-fade-in-up delay-2">
                {reports.map((report) => {
                    const date = new Date(report.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric', month: 'short', day: 'numeric'
                    })
                    const bpStatus = getBPStatus(report.bpSystolic, report.bpDiastolic)

                    return (
                        <div
                            key={report.id}
                            className="card report-list-item"
                            onClick={() => navigate(`/report/${report.id}`)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: 'var(--space-5)',
                                marginBottom: 'var(--space-4)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
                                <div style={{
                                    width: '56px', height: '56px', borderRadius: 'var(--radius-lg)',
                                    background: 'var(--primary-100)', color: 'var(--primary-600)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '24px'
                                }}>
                                    <FiFileText />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', color: 'var(--text-primary)', marginBottom: '4px' }}>
                                        {report.fullName}'s Report
                                    </h3>
                                    <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <FiClock /> {date}
                                        </span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <strong>Score:</strong>
                                            <span style={{
                                                color: report.healthScore >= 80 ? 'var(--success-500)' : report.healthScore >= 60 ? 'var(--warning-500)' : 'var(--danger-500)',
                                                fontWeight: 'var(--font-semibold)'
                                            }}>
                                                {report.healthScore}/100
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                                <span className={`badge badge-${bpStatus.color}`}>BP: {bpStatus.label}</span>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    style={{ padding: '8px' }}
                                    onClick={(e) => handleDelete(e, report.id)}
                                >
                                    <FiTrash2 style={{ color: 'var(--danger-500)' }} />
                                </button>
                                <FiChevronRight style={{ color: 'var(--text-tertiary)', fontSize: '20px' }} />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
