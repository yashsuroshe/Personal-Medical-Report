import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
    FiArrowLeft, FiDownload, FiPrinter, FiCalendar, FiUser
} from 'react-icons/fi'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import { getBMICategory, getBPStatus } from '../utils/calculations'
import ChatWidget from '../components/chat/ChatWidget'
import './ReportDetailPage.css'

export default function ReportDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { t } = useTranslation()
    const [report, setReport] = useState(null)
    const [isExporting, setIsExporting] = useState(false)
    const reportRef = useRef(null)

    useEffect(() => {
        const savedReports = JSON.parse(localStorage.getItem('medvault-reports') || '[]')
        const found = savedReports.find(r => r.id === id)
        if (found) {
            setReport(found)
        } else {
            navigate('/reports')
        }
    }, [id, navigate])

    if (!report) return null

    const bpStatus = getBPStatus(Number(report.bpSystolic), Number(report.bpDiastolic))
    const bmiCat = report.bmi ? getBMICategory(report.bmi) : null

    const handlePrint = () => {
        window.print()
    }

    const handleExportPDF = async () => {
        if (!reportRef.current) return
        setIsExporting(true)
        try {
            const canvas = await html2canvas(reportRef.current, {
                scale: 2,
                useCORS: true,
                logging: false
            })
            const imgData = canvas.toDataURL('image/jpeg', 1.0)
            const pdf = new jsPDF('p', 'mm', 'a4')
            const pdfWidth = pdf.internal.pageSize.getWidth()
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width

            pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight)
            pdf.save(`MedVault_Report_${report.fullName.replace(/\s+/g, '_')}_${new Date(report.createdAt).toISOString().split('T')[0]}.pdf`)
        } catch (err) {
            console.error('Failed to export PDF:', err)
        } finally {
            setIsExporting(false)
        }
    }

    return (
        <div className="page-container">
            {/* Header Actions */}
            <div className="report-detail-actions no-print animate-fade-in-down">
                <button className="btn btn-secondary" onClick={() => navigate(-1)}>
                    <FiArrowLeft /> Back
                </button>
                <div className="action-group">
                    <button className="btn btn-secondary" onClick={handlePrint}>
                        <FiPrinter /> Print
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={handleExportPDF}
                        disabled={isExporting}
                    >
                        <FiDownload /> {isExporting ? 'Generating...' : 'Export PDF'}
                    </button>
                </div>
            </div>

            {/* The Printable Report Container */}
            <div className="report-document animate-fade-in-up" ref={reportRef}>
                {/* Document Header */}
                <div className="doc-header">
                    <div className="doc-brand">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <rect width="32" height="32" rx="8" fill="#1A56DB" />
                            <path d="M16 8c-2.5 0-4.5 1.5-5.5 3.5C9 13 8 15 8 17c0 4.4 3.6 8 8 8s8-3.6 8-8c0-2-1-4-2.5-5.5C20.5 9.5 18.5 8 16 8z" fill="white" />
                            <path d="M16 11v6M13 17h6" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <h2>MedVault AI</h2>
                    </div>
                    <div className="doc-meta">
                        <p><FiCalendar /> <strong>Date:</strong> {new Date(report.createdAt).toLocaleDateString()}</p>
                        <p><FiUser /> <strong>Patient ID:</strong> {report.id.replace('report_', 'PT-')}</p>
                    </div>
                </div>

                <h1 className="doc-title">Comprehensive Medical Report</h1>

                {/* Patient Profile */}
                <div className="doc-section">
                    <h3 className="doc-section-title">Patient Profile</h3>
                    <div className="doc-grid doc-grid-3">
                        <div>
                            <span className="doc-label">Name</span>
                            <span className="doc-value">{report.fullName || '--'}</span>
                        </div>
                        <div>
                            <span className="doc-label">Age / Gender</span>
                            <span className="doc-value">{report.age || '--'} Y / {report.gender || '--'}</span>
                        </div>
                        <div>
                            <span className="doc-label">Blood Group</span>
                            <span className="doc-value">{report.bloodGroup || '--'}</span>
                        </div>
                        <div>
                            <span className="doc-label">Phone</span>
                            <span className="doc-value">{report.phone || '--'}</span>
                        </div>
                        <div>
                            <span className="doc-label">Email</span>
                            <span className="doc-value">{report.email || '--'}</span>
                        </div>
                        <div>
                            <span className="doc-label">Emergency Contact</span>
                            <span className="doc-value">{report.emergencyContact || '--'}</span>
                        </div>
                    </div>
                </div>

                {/* Health Insights Summary (AI generated placeholder based on score) */}
                <div className="doc-section doc-ai-summary">
                    <div className="doc-ai-header">
                        <span className="health-score-badge" style={{
                            background: report.healthScore >= 80 ? '#dcfce7' : report.healthScore >= 60 ? '#fef3c7' : '#fee2e2',
                            color: report.healthScore >= 80 ? '#166534' : report.healthScore >= 60 ? '#92400e' : '#991b1b'
                        }}>
                            Health Score: {report.healthScore}/100
                        </span>
                        <h4>AI Health Intelligence Summary</h4>
                    </div>
                    <p>
                        Based on the compiled vitals and lab metrics, the patient shows a
                        {report.healthScore >= 80 ? ' robust and healthy profile. All major indicators fall within the nominal reference ranges.'
                            : report.healthScore >= 60 ? ' moderately healthy profile with certain areas requiring attention or lifestyle modification.'
                                : ' critical profile. Immediate medical consultation is advised due to abnormal vital signs or lab results.'}
                    </p>
                </div>

                {/* Vitals */}
                <div className="doc-section">
                    <h3 className="doc-section-title">Clinical Vitals & Measurements</h3>
                    <div className="doc-grid doc-grid-4">
                        <div className="vital-box">
                            <span className="doc-label">BMI</span>
                            <span className="doc-value">{report.bmi || '--'}</span>
                            <span className="doc-subtext">{bmiCat ? bmiCat.label : ''}</span>
                        </div>
                        <div className="vital-box">
                            <span className="doc-label">Blood Pressure</span>
                            <span className="doc-value">
                                {report.bpSystolic && report.bpDiastolic ? `${report.bpSystolic}/${report.bpDiastolic}` : '--/--'}
                            </span>
                            <span className="doc-subtext">{bpStatus.label}</span>
                        </div>
                        <div className="vital-box">
                            <span className="doc-label">Heart Rate</span>
                            <span className="doc-value">{report.heartRate || '--'} bpm</span>
                        </div>
                        <div className="vital-box">
                            <span className="doc-label">SpO2</span>
                            <span className="doc-value">{report.spo2 || '--'}%</span>
                        </div>
                        <div className="vital-box">
                            <span className="doc-label">Blood Sugar (Fasting)</span>
                            <span className="doc-value">{report.sugarFasting || '--'} mg/dL</span>
                        </div>
                        <div className="vital-box">
                            <span className="doc-label">Temperature</span>
                            <span className="doc-value">{report.temperature || '--'} °F</span>
                        </div>
                    </div>
                </div>

                {/* Medical History & Lifestyle */}
                <div className="doc-section">
                    <h3 className="doc-section-title">Medical History & Lifestyle Context</h3>
                    <div className="doc-grid doc-grid-2">
                        <div>
                            <span className="doc-label">Pre-existing Conditions</span>
                            <div className="doc-value">{report.conditions?.length ? report.conditions.join(', ') : 'None reported'}</div>
                            {report.customConditions && <div className="doc-value">{report.customConditions}</div>}
                        </div>
                        <div>
                            <span className="doc-label">Allergies</span>
                            <div className="doc-value">
                                {report.allergies?.filter(a => a.name).length
                                    ? report.allergies.filter(a => a.name).map(a => `${a.name} (${a.severity})`).join(', ')
                                    : 'None reported'}
                            </div>
                        </div>
                        <div>
                            <span className="doc-label">Habits (Smoking / Alcohol)</span>
                            <div className="doc-value">
                                {report.smokingStatus || 'Unknown'} / {report.alcoholConsumption || 'Unknown'}
                            </div>
                        </div>
                        <div>
                            <span className="doc-label">Diet & Exercise</span>
                            <div className="doc-value">
                                {report.dietType || 'Unknown'} — {report.exerciseFrequency || 'Unknown'}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Lab Results (if any) */}
                {report.labResults?.length > 0 && (
                    <div className="doc-section">
                        <h3 className="doc-section-title">Laboratory Investigations</h3>
                        <table className="doc-table">
                            <thead>
                                <tr>
                                    <th>Test Name</th>
                                    <th>Result</th>
                                    <th>Reference Range</th>
                                </tr>
                            </thead>
                            <tbody>
                                {report.labResults.map((lab, i) => {
                                    if (!lab.name) return null
                                    return (
                                        <tr key={i}>
                                            <td>{lab.name}</td>
                                            <td><strong>{lab.value}</strong> {lab.unit}</td>
                                            <td>{lab.refLow} – {lab.refHigh} {lab.unit}</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="doc-footer">
                    <p>Generated securely by MedVault AI on {new Date().toLocaleString()}</p>
                    <p style={{ marginTop: '4px', fontSize: '10px' }}>This report is intended for informational purposes and does not replace professional medical diagnosis.</p>
                </div>
            </div>
            <ChatWidget report={report} />
        </div>
    )
}
