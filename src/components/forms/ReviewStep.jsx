import { useTranslation } from 'react-i18next'
import { FiEdit2 } from 'react-icons/fi'
import { calculateBMI, getBMICategory, getBPStatus, calculateHealthScore } from '../../utils/calculations'

export default function ReviewStep({ formData, onGoToStep }) {
    const { t } = useTranslation()
    const healthScore = calculateHealthScore(formData)
    const bmi = calculateBMI(formData.height, formData.weight)
    const bmiCat = getBMICategory(bmi)
    const bpStatus = getBPStatus(Number(formData.bpSystolic), Number(formData.bpDiastolic))

    const circumference = 2 * Math.PI * 50
    const offset = circumference - (healthScore / 100) * circumference
    const scoreColor = healthScore >= 80 ? 'var(--success-500)' : healthScore >= 60 ? 'var(--warning-500)' : 'var(--danger-500)'

    const reviewField = (label, value) => (
        <div className="review-item">
            <span className="review-label">{label}</span>
            <span className={`review-value ${!value ? 'empty' : ''}`}>
                {value || 'Not provided'}
            </span>
        </div>
    )

    return (
        <div>
            {/* Health Score */}
            <div className="health-score-preview">
                <div className="health-score-ring">
                    <svg width="120" height="120" viewBox="0 0 120 120">
                        <circle className="health-score-ring-bg" cx="60" cy="60" r="50" />
                        <circle
                            className="health-score-ring-fill"
                            cx="60" cy="60" r="50"
                            stroke={scoreColor}
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                        />
                    </svg>
                    <div className="health-score-value">
                        <span className="health-score-number">{healthScore}</span>
                        <span className="health-score-max">/ 100</span>
                    </div>
                </div>
                <div className="health-score-info">
                    <h3>Your Health Score</h3>
                    <p>
                        {healthScore >= 80
                            ? 'Great! Your vitals and lifestyle indicate good overall health.'
                            : healthScore >= 60
                                ? 'Fair. Some areas could use improvement — review the details below.'
                                : 'Attention needed. Several health indicators require follow-up with a doctor.'}
                    </p>
                </div>
            </div>

            {/* Personal Info Review */}
            <div className="review-section">
                <div className="review-section-header">
                    <span className="review-section-title">👤 Personal Information</span>
                    <button className="review-edit-btn" onClick={() => onGoToStep(0)}>
                        <FiEdit2 size={12} /> Edit
                    </button>
                </div>
                <div className="review-grid">
                    {reviewField('Full Name', formData.fullName)}
                    {reviewField('Age', formData.age ? `${formData.age} years` : null)}
                    {reviewField('Gender', formData.gender)}
                    {reviewField('Blood Group', formData.bloodGroup)}
                    {reviewField('Phone', formData.phone)}
                    {reviewField('Email', formData.email)}
                </div>
            </div>

            {/* Vitals Review */}
            <div className="review-section">
                <div className="review-section-header">
                    <span className="review-section-title">💓 Vitals</span>
                    <button className="review-edit-btn" onClick={() => onGoToStep(1)}>
                        <FiEdit2 size={12} /> Edit
                    </button>
                </div>
                <div className="review-grid">
                    {reviewField('BMI', bmi ? `${bmi} (${bmiCat.label})` : null)}
                    {reviewField('Blood Pressure', formData.bpSystolic ? `${formData.bpSystolic}/${formData.bpDiastolic} (${bpStatus.label})` : null)}
                    {reviewField('Heart Rate', formData.heartRate ? `${formData.heartRate} bpm` : null)}
                    {reviewField('SpO₂', formData.spo2 ? `${formData.spo2}%` : null)}
                    {reviewField('Blood Sugar (Fasting)', formData.sugarFasting ? `${formData.sugarFasting} mg/dL` : null)}
                    {reviewField('Temperature', formData.temperature ? `${formData.temperature}°F` : null)}
                </div>
            </div>

            {/* Medical History Review */}
            <div className="review-section">
                <div className="review-section-header">
                    <span className="review-section-title">🏥 Medical History</span>
                    <button className="review-edit-btn" onClick={() => onGoToStep(2)}>
                        <FiEdit2 size={12} /> Edit
                    </button>
                </div>
                <div className="review-grid">
                    {reviewField('Conditions', formData.conditions?.length > 0 ? formData.conditions.join(', ') : null)}
                    {reviewField('Family History', formData.familyHistory)}
                    {reviewField('Vaccinations', formData.vaccinations)}
                </div>
            </div>

            {/* Medications Review */}
            <div className="review-section">
                <div className="review-section-header">
                    <span className="review-section-title">💊 Medications</span>
                    <button className="review-edit-btn" onClick={() => onGoToStep(3)}>
                        <FiEdit2 size={12} /> Edit
                    </button>
                </div>
                {formData.medications.filter(m => m.name).length > 0 ? (
                    formData.medications.filter(m => m.name).map((med, i) => (
                        <div key={i} style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                            <strong>{med.name}</strong> — {med.dosage} {med.frequency && `(${med.frequency})`}
                        </div>
                    ))
                ) : (
                    <span className="review-value empty">No medications listed</span>
                )}
            </div>

            {/* Lab Results Review */}
            {formData.labResults?.length > 0 && (
                <div className="review-section">
                    <div className="review-section-header">
                        <span className="review-section-title">🧪 Lab Results</span>
                        <button className="review-edit-btn" onClick={() => onGoToStep(5)}>
                            <FiEdit2 size={12} /> Edit
                        </button>
                    </div>
                    <div className="review-grid">
                        {formData.labResults.map((lab, i) => (
                            reviewField(lab.name, lab.value ? `${lab.value} ${lab.unit}` : null)
                        ))}
                    </div>
                </div>
            )}

            {/* Lifestyle Review */}
            <div className="review-section">
                <div className="review-section-header">
                    <span className="review-section-title">🏃 Lifestyle</span>
                    <button className="review-edit-btn" onClick={() => onGoToStep(6)}>
                        <FiEdit2 size={12} /> Edit
                    </button>
                </div>
                <div className="review-grid">
                    {reviewField('Smoking', formData.smokingStatus || null)}
                    {reviewField('Alcohol', formData.alcoholConsumption || null)}
                    {reviewField('Exercise', formData.exerciseFrequency || null)}
                    {reviewField('Diet', formData.dietType || null)}
                    {reviewField('Sleep', formData.sleepHours ? `${formData.sleepHours} hours` : null)}
                    {reviewField('Stress Level', formData.stressLevel ? `${formData.stressLevel}/10` : null)}
                </div>
            </div>

            {/* Disclaimer */}
            <div style={{
                padding: 'var(--space-4)',
                background: 'var(--warning-50)',
                border: '1px solid var(--warning-200)',
                borderRadius: 'var(--radius-lg)',
                marginTop: 'var(--space-6)',
                fontSize: 'var(--text-xs)',
                color: 'var(--warning-700)',
                lineHeight: 'var(--leading-relaxed)'
            }}>
                ⚠️ <strong>Disclaimer:</strong> {t('app.disclaimer')}
            </div>
        </div>
    )
}
