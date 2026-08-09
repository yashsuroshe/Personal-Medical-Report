import { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import {
    FiUser, FiActivity, FiClipboard, FiPackage,
    FiAlertCircle, FiDroplet, FiHeart, FiCheck,
    FiChevronLeft, FiChevronRight, FiSave, FiUploadCloud, FiCpu, FiFileText
} from 'react-icons/fi'
import { FORM_STEPS, INITIAL_REPORT_DATA } from '../utils/constants'
import { calculateBMI, calculateAge, calculateHealthScore } from '../utils/calculations'
import { extractDataFromReport } from '../services/geminiService'
import PersonalInfoStep from '../components/forms/PersonalInfoStep'
import VitalsStep from '../components/forms/VitalsStep'
import MedicalHistoryStep from '../components/forms/MedicalHistoryStep'
import MedicationsStep from '../components/forms/MedicationsStep'
import AllergiesStep from '../components/forms/AllergiesStep'
import LabResultsStep from '../components/forms/LabResultsStep'
import LifestyleStep from '../components/forms/LifestyleStep'
import ReviewStep from '../components/forms/ReviewStep'
import './NewReportPage.css'

const stepIcons = [FiUser, FiActivity, FiClipboard, FiPackage, FiAlertCircle, FiDroplet, FiHeart, FiCheck]

export default function NewReportPage() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [currentStep, setCurrentStep] = useState(0)
    const [formData, setFormData] = useState({ ...INITIAL_REPORT_DATA })
    const [errors, setErrors] = useState({})
    const [scanMode, setScanMode] = useState(false)
    const [isScanning, setIsScanning] = useState(false)

    const updateField = useCallback((field, value) => {
        setFormData(prev => {
            const updated = { ...prev, [field]: value }

            // Auto-calculate derived fields
            if (field === 'height' || field === 'weight') {
                updated.bmi = calculateBMI(
                    field === 'height' ? value : prev.height,
                    field === 'weight' ? value : prev.weight
                )
            }
            if (field === 'dateOfBirth') {
                updated.age = calculateAge(value)
            }

            return updated
        })

        // Clear error for this field
        if (errors[field]) {
            setErrors(prev => {
                const next = { ...prev }
                delete next[field]
                return next
            })
        }
    }, [errors])

    const goNext = () => {
        if (currentStep < FORM_STEPS.length - 1) {
            setCurrentStep(prev => prev + 1)
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    const goPrev = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1)
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    const goToStep = (step) => {
        setCurrentStep(step)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handleSubmit = () => {
        const report = {
            ...formData,
            healthScore: calculateHealthScore(formData),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            id: 'report_' + Date.now(),
        }

        // Save to localStorage for now (Firestore later)
        const existing = JSON.parse(localStorage.getItem('medvault-reports') || '[]')
        existing.push(report)
        localStorage.setItem('medvault-reports', JSON.stringify(existing))

        navigate('/reports')
    }

    const renderStep = () => {
        const props = { formData, updateField, errors }
        switch (currentStep) {
            case 0: return <PersonalInfoStep {...props} />
            case 1: return <VitalsStep {...props} />
            case 2: return <MedicalHistoryStep {...props} />
            case 3: return <MedicationsStep {...props} />
            case 4: return <AllergiesStep {...props} />
            case 5: return <LabResultsStep {...props} />
            case 6: return <LifestyleStep {...props} />
            case 7: return <ReviewStep formData={formData} onGoToStep={goToStep} />
            default: return null
        }
    }

    const handleSimulatedScan = () => {
        setIsScanning(true)
        setTimeout(() => {
            setFormData(prev => ({
                ...prev,
                firstName: 'Demo',
                lastName: 'Patient',
                dateOfBirth: '1985-06-15',
                gender: 'Female',
                height: 165,
                weight: 68,
                bpSystolic: 118,
                bpDiastolic: 78,
                bloodGroup: 'B+',
                hemoglobin: 13.5,
                fastingBloodSugar: 92,
                totalCholesterol: 180,
                bmi: calculateBMI(165, 68),
                age: calculateAge('1985-06-15')
            }))
            setIsScanning(false)
            setScanMode(false)
            setCurrentStep(7)
        }, 3500)
    }

    const handleActualScan = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        // If no api key is present, fallback to simulated scan
        if (!import.meta.env.VITE_GEMINI_API_KEY) {
            handleSimulatedScan();
            return;
        }

        setIsScanning(true)
        try {
            const reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onload = async () => {
                try {
                    const base64Str = reader.result.split(',')[1]
                    const extractedData = await extractDataFromReport(base64Str, file.type)

                    setFormData(prev => ({ ...prev, ...extractedData }))
                    setScanMode(false)
                    setCurrentStep(7) // Go to review
                } catch (err) {
                    alert('Error parsing report: ' + err.message)
                } finally {
                    setIsScanning(false)
                }
            }
        } catch (error) {
            setIsScanning(false)
            alert('Failed to read file.')
        }
    }

    const progress = ((currentStep + 1) / FORM_STEPS.length) * 100

    return (
        <div className="page-container new-report-page">

            {/* Mode Toggle UI */}
            <div className="nr-mode-toggle animate-fade-in-down">
                <button
                    className={`nr-mode-btn ${!scanMode ? 'active' : ''}`}
                    onClick={() => setScanMode(false)}
                >
                    <FiFileText /> Manual Entry
                </button>
                <button
                    className={`nr-mode-btn ${scanMode ? 'active' : ''} ai-scan-btn`}
                    onClick={() => setScanMode(true)}
                >
                    <FiCpu /> AI Smart Scan
                </button>
            </div>

            {scanMode ? (
                /* ── AI Scanner UI (Phase 5 Mock) ── */
                <div className="nr-scanner-view card animate-fade-in-up">
                    <h2 className="nr-scan-title">Scan Physical Lab Report</h2>
                    <p className="nr-scan-subtitle">Powered by Gemini Vision AI</p>

                    <label className="nr-upload-zone" htmlFor="reportScanInput">
                        {isScanning ? (
                            <div className="nr-scanning-state">
                                <FiCpu className="nr-scan-icon spin" />
                                <h3>Processing Document...</h3>
                                <p>Extracting vitals, lab results and medical history.</p>
                                <div className="nr-scan-laser-box">
                                    <div className="nr-scan-laser"></div>
                                </div>
                            </div>
                        ) : (
                            <>
                                <FiUploadCloud className="nr-upload-icon" />
                                <h3>Drag & Drop your report PDF or Image here</h3>
                                <p>or click to browse files</p>
                                <span className="health-indicator success" style={{ marginTop: '12px' }}>
                                    Automagically fills the 8-step form!
                                </span>
                            </>
                        )}
                    </label>
                    <input
                        type="file"
                        id="reportScanInput"
                        accept="image/png, image/jpeg, application/pdf"
                        style={{ display: 'none' }}
                        onChange={handleActualScan}
                        disabled={isScanning}
                    />
                </div>
            ) : (
                <>
                    {/* Progress Header */}
                    <div className="form-progress-header animate-fade-in-down">
                        <div className="form-progress-bar">
                            <div className="form-progress-fill" style={{ width: `${progress}%` }}></div>
                        </div>
                        <div className="form-steps-nav">
                            {FORM_STEPS.map((step, i) => {
                                const Icon = stepIcons[i]
                                const isActive = i === currentStep
                                const isCompleted = i < currentStep
                                return (
                                    <button
                                        key={step.id}
                                        className={`form-step-indicator ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                                        onClick={() => goToStep(i)}
                                        title={t(step.labelKey)}
                                    >
                                        <span className="step-indicator-icon">
                                            {isCompleted ? <FiCheck /> : <Icon />}
                                        </span>
                                        <span className="step-indicator-label">{t(step.labelKey)}</span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Step Title */}
                    <div className="form-step-header animate-fade-in-up">
                        <span className="form-step-count">
                            {t('form.step')} {currentStep + 1} {t('form.of')} {FORM_STEPS.length}
                        </span>
                        <h2 className="form-step-title">{t(FORM_STEPS[currentStep].labelKey)}</h2>
                    </div>

                    {/* Step Content */}
                    <div className="form-step-content card animate-fade-in-up delay-1" key={currentStep}>
                        {renderStep()}
                    </div>

                    {/* Navigation */}
                    <div className="form-navigation animate-fade-in-up delay-2">
                        <button
                            className="btn btn-secondary"
                            onClick={goPrev}
                            disabled={currentStep === 0}
                        >
                            <FiChevronLeft /> {t('form.previous')}
                        </button>

                        <div className="form-nav-right">
                            {currentStep < FORM_STEPS.length - 1 ? (
                                <button className="btn btn-primary" onClick={goNext}>
                                    {t('form.next')} <FiChevronRight />
                                </button>
                            ) : (
                                <button className="btn btn-success btn-lg" onClick={handleSubmit}>
                                    <FiSave /> {t('form.submit')}
                                </button>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
