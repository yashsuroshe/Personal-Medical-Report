import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    FiUser, FiClipboard, FiCheckCircle, FiAlertTriangle,
    FiMessageSquare, FiEye, FiSend, FiXCircle, FiActivity,
    FiHeart, FiDroplet, FiThermometer
} from 'react-icons/fi'
import './DoctorPortalPage.css'

// Helper: badge color based on health score
function scoreBadge(score) {
    if (score >= 80) return 'badge-success'
    if (score >= 60) return 'badge-warning'
    return 'badge-danger'
}

// Quick vital item
function VitalChip({ icon, label, value }) {
    return (
        <div className="dp-vital-chip">
            <span className="dp-vital-icon">{icon}</span>
            <div>
                <div className="dp-vital-label">{label}</div>
                <div className="dp-vital-value">{value}</div>
            </div>
        </div>
    )
}

export default function DoctorPortalPage() {
    const navigate = useNavigate()
    const [reports, setReports] = useState([])
    const [selected, setSelected] = useState(null)
    const [annotation, setAnnotation] = useState('')
    const [annotations, setAnnotations] = useState({}) // { reportId: [{ text, time, type }] }
    const [filterStatus, setFilterStatus] = useState('all') // all | pending | approved | flagged
    const [statusMap, setStatusMap] = useState({}) // { reportId: 'pending'|'approved'|'flagged' }

    // Load reports from localStorage
    useEffect(() => {
        const stored = localStorage.getItem('medvault_reports')
        if (stored) {
            const parsed = JSON.parse(stored)
            setReports(parsed)
            if (parsed.length > 0) setSelected(parsed[0])
            // Init all as pending
            const init = {}
            parsed.forEach(r => { init[r.id] = 'pending' })
            setStatusMap(init)
        }
    }, [])

    // Load saved annotations from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('medvault_annotations')
        if (saved) setAnnotations(JSON.parse(saved))
    }, [])

    const saveAnnotation = () => {
        if (!annotation.trim() || !selected) return
        const entry = { text: annotation.trim(), time: new Date().toLocaleString(), type: 'note' }
        const updated = {
            ...annotations,
            [selected.id]: [...(annotations[selected.id] || []), entry]
        }
        setAnnotations(updated)
        localStorage.setItem('medvault_annotations', JSON.stringify(updated))
        setAnnotation('')
    }

    const setStatus = (reportId, status) => {
        const updated = { ...statusMap, [reportId]: status }
        setStatusMap(updated)
    }

    const filteredReports = reports.filter(r => {
        if (filterStatus === 'all') return true
        return statusMap[r.id] === filterStatus
    })

    if (reports.length === 0) {
        return (
            <div className="page-container">
                <div className="page-header">
                    <h1 className="page-title animate-fade-in-up">🩺 Doctor Portal</h1>
                </div>
                <div className="card dp-empty animate-fade-in-up">
                    <FiClipboard size={48} className="dp-empty-icon" />
                    <h3>No patient reports found</h3>
                    <p>Seed demo data from Settings → Demo Data, or have patients submit reports first.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/settings')}>
                        Go to Settings
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title animate-fade-in-up">🩺 Doctor Portal</h1>
                <p className="page-subtitle animate-fade-in-up delay-1">Review patient reports and add clinical annotations</p>
            </div>

            <div className="dp-layout animate-fade-in-up delay-1">

                {/* ── LEFT: Patient List ─────────────────────────────── */}
                <aside className="dp-sidebar">
                    {/* Filter tabs */}
                    <div className="dp-filter-tabs">
                        {['all', 'pending', 'approved', 'flagged'].map(f => (
                            <button
                                key={f}
                                className={`dp-filter-tab ${filterStatus === f ? 'active' : ''}`}
                                onClick={() => setFilterStatus(f)}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="dp-patient-list">
                        {filteredReports.length === 0 && (
                            <p className="dp-no-results">No reports match this filter.</p>
                        )}
                        {filteredReports.map(r => {
                            const status = statusMap[r.id] || 'pending'
                            return (
                                <div
                                    key={r.id}
                                    className={`dp-patient-card ${selected?.id === r.id ? 'active' : ''}`}
                                    onClick={() => setSelected(r)}
                                >
                                    <div className="dp-patient-avatar">
                                        {(r.firstName?.[0] || '?')}{(r.lastName?.[0] || '')}
                                    </div>
                                    <div className="dp-patient-info">
                                        <p className="dp-patient-name">{r.firstName} {r.lastName}</p>
                                        <p className="dp-patient-meta">{r.gender} · {r.bloodGroup} · Score: <strong>{r.healthScore}</strong></p>
                                        <p className="dp-patient-date">{new Date(r.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div className={`dp-status-dot dp-status-${status}`} title={status} />
                                </div>
                            )
                        })}
                    </div>
                </aside>

                {/* ── RIGHT: Review Panel ────────────────────────────── */}
                {selected && (
                    <section className="dp-review-panel">

                        {/* Header */}
                        <div className="dp-review-header card">
                            <div className="dp-review-patient">
                                <div className="dp-review-avatar">
                                    {selected.firstName?.[0]}{selected.lastName?.[0]}
                                </div>
                                <div>
                                    <h2 className="dp-review-name">{selected.firstName} {selected.lastName}</h2>
                                    <p className="dp-review-meta">
                                        DOB: {selected.dateOfBirth} &nbsp;·&nbsp; {selected.gender} &nbsp;·&nbsp; Blood: {selected.bloodGroup}
                                    </p>
                                    <p className="dp-review-meta">
                                        Report Date: {new Date(selected.createdAt).toLocaleString()}
                                    </p>
                                </div>
                                <div className="dp-review-score-col">
                                    <div className={`dp-health-badge ${scoreBadge(selected.healthScore)}`}>
                                        {selected.healthScore}<small>/100</small>
                                    </div>
                                    <span className="dp-score-label">Health Score</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="dp-action-row">
                                <button
                                    className={`btn btn-sm ${statusMap[selected.id] === 'approved' ? 'btn-success' : 'btn-outline'}`}
                                    onClick={() => setStatus(selected.id, 'approved')}
                                >
                                    <FiCheckCircle /> Approve
                                </button>
                                <button
                                    className={`btn btn-sm ${statusMap[selected.id] === 'flagged' ? 'btn-danger' : 'btn-outline'}`}
                                    onClick={() => setStatus(selected.id, 'flagged')}
                                >
                                    <FiAlertTriangle /> Flag for Review
                                </button>
                                <button className="btn btn-sm btn-outline" onClick={() => navigate(`/report/${selected.id}`)}>
                                    <FiEye /> View Full Report
                                </button>
                            </div>
                        </div>

                        {/* Vitals grid */}
                        <div className="card dp-vitals-card">
                            <h3 className="dp-section-title"><FiActivity /> Key Vitals</h3>
                            <div className="dp-vitals-grid">
                                <VitalChip icon={<FiHeart />} label="Heart Rate" value={`${selected.heartRate || '—'} bpm`} />
                                <VitalChip icon={<FiDroplet />} label="Blood Pressure" value={`${selected.bpSystolic || '—'}/${selected.bpDiastolic || '—'} mmHg`} />
                                <VitalChip icon={<FiActivity />} label="SpO₂" value={`${selected.oxygenSaturation || '—'}%`} />
                                <VitalChip icon={<FiThermometer />} label="Temperature" value={`${selected.temperature || '—'} °F`} />
                                <VitalChip icon={<FiDroplet />} label="Fasting Sugar" value={`${selected.fastingBloodSugar || '—'} mg/dL`} />
                                <VitalChip icon={<FiActivity />} label="HbA1c" value={`${selected.hba1c || '—'}%`} />
                                <VitalChip icon={<FiDroplet />} label="Cholesterol" value={`${selected.totalCholesterol || '—'} mg/dL`} />
                                <VitalChip icon={<FiActivity />} label="BMI" value={`${selected.bmi || '—'}`} />
                            </div>
                        </div>

                        {/* Medical Notes Summary */}
                        <div className="card dp-notes-summary">
                            <h3 className="dp-section-title"><FiClipboard /> Patient Notes</h3>
                            <div className="dp-notes-grid">
                                <div className="dp-note-item">
                                    <span className="dp-note-label">Existing Conditions</span>
                                    <span className="dp-note-value">{selected.existingConditions || 'None reported'}</span>
                                </div>
                                <div className="dp-note-item">
                                    <span className="dp-note-label">Current Medications</span>
                                    <span className="dp-note-value">{selected.currentMedications || 'None'}</span>
                                </div>
                                <div className="dp-note-item">
                                    <span className="dp-note-label">Allergies</span>
                                    <span className="dp-note-value">{selected.allergies || 'None'}</span>
                                </div>
                                <div className="dp-note-item">
                                    <span className="dp-note-label">Family History</span>
                                    <span className="dp-note-value">{selected.familyHistory || 'Not specified'}</span>
                                </div>
                                <div className="dp-note-item">
                                    <span className="dp-note-label">Lifestyle</span>
                                    <span className="dp-note-value">
                                        {selected.exerciseFrequency} exercise · {selected.sleepHours}h sleep · {selected.smokingStatus} smoker
                                    </span>
                                </div>
                                <div className="dp-note-item">
                                    <span className="dp-note-label">Patient Notes</span>
                                    <span className="dp-note-value">{selected.notes || '—'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Clinical Annotations */}
                        <div className="card dp-annotation-box">
                            <h3 className="dp-section-title"><FiMessageSquare /> Clinical Annotations</h3>

                            {/* Existing annotations */}
                            <div className="dp-annotation-list">
                                {(annotations[selected.id] || []).length === 0 && (
                                    <p className="dp-no-annotations">No annotations yet. Add your clinical notes below.</p>
                                )}
                                {(annotations[selected.id] || []).map((a, i) => (
                                    <div key={i} className="dp-annotation-entry">
                                        <div className="dp-annotation-meta">
                                            <span className="dp-annotation-author">Dr. (You)</span>
                                            <span className="dp-annotation-time">{a.time}</span>
                                        </div>
                                        <p className="dp-annotation-text">{a.text}</p>
                                    </div>
                                ))}
                            </div>

                            {/* New annotation input */}
                            <div className="dp-annotation-input-row">
                                <textarea
                                    className="dp-annotation-textarea"
                                    rows={3}
                                    placeholder="Write your clinical observation, recommendation, or follow-up action…"
                                    value={annotation}
                                    onChange={e => setAnnotation(e.target.value)}
                                />
                                <button className="btn btn-primary dp-send-btn" onClick={saveAnnotation} disabled={!annotation.trim()}>
                                    <FiSend /> Add Note
                                </button>
                            </div>
                        </div>

                    </section>
                )}
            </div>
        </div>
    )
}
