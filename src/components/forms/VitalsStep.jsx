import { useTranslation } from 'react-i18next'
import { calculateBMI, getBMICategory, getBPStatus, getHeartRateStatus, getSpO2Status, getBloodSugarStatus } from '../../utils/calculations'

export default function VitalsStep({ formData, updateField, errors }) {
    const { t } = useTranslation()

    const bmi = calculateBMI(formData.height, formData.weight)
    const bmiCat = getBMICategory(bmi)
    const bpStatus = getBPStatus(Number(formData.bpSystolic), Number(formData.bpDiastolic))
    const hrStatus = getHeartRateStatus(Number(formData.heartRate))
    const spo2Status = getSpO2Status(Number(formData.spo2))
    const sugarStatus = getBloodSugarStatus(Number(formData.sugarFasting))

    return (
        <div>
            {/* Height & Weight & BMI */}
            <div className="form-subsection-title">📏 Body Measurements</div>
            <div className="form-grid-3">
                <div className="input-group">
                    <label className="input-label">{t('form.height')}</label>
                    <input
                        className="input-field"
                        type="number"
                        placeholder="170"
                        value={formData.height}
                        onChange={e => updateField('height', e.target.value)}
                    />
                </div>
                <div className="input-group">
                    <label className="input-label">{t('form.weight')}</label>
                    <input
                        className="input-field"
                        type="number"
                        placeholder="70"
                        value={formData.weight}
                        onChange={e => updateField('weight', e.target.value)}
                    />
                </div>
                <div className="input-group">
                    <label className="input-label">BMI (Auto-calculated)</label>
                    <input
                        className="input-field"
                        type="text"
                        value={bmi ? `${bmi}` : '--'}
                        readOnly
                        style={{ background: 'var(--bg-secondary)' }}
                    />
                    {bmi && (
                        <span className={`health-indicator ${bmiCat.color}`}>
                            {bmiCat.category === 'normal' ? '✓' : '⚠'} {bmiCat.label}
                        </span>
                    )}
                </div>
            </div>

            {/* Blood Pressure */}
            <div className="form-subsection">
                <div className="form-subsection-title">🩺 Blood Pressure</div>
                <div className="form-grid-3">
                    <div className="input-group">
                        <label className="input-label">{t('form.bpSystolic')}</label>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="120"
                            value={formData.bpSystolic}
                            onChange={e => updateField('bpSystolic', e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <label className="input-label">{t('form.bpDiastolic')}</label>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="80"
                            value={formData.bpDiastolic}
                            onChange={e => updateField('bpDiastolic', e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Status</label>
                        <div className={`health-indicator ${bpStatus.color}`} style={{ marginTop: 'var(--space-3)' }}>
                            {bpStatus.category === 'normal' ? '✓' : '⚠'} {bpStatus.label}
                        </div>
                    </div>
                </div>
            </div>

            {/* Heart Rate & SpO2 & Temp */}
            <div className="form-subsection">
                <div className="form-subsection-title">💓 Cardiovascular & Respiratory</div>
                <div className="form-grid-3">
                    <div className="input-group">
                        <label className="input-label">{t('form.heartRate')}</label>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="72"
                            value={formData.heartRate}
                            onChange={e => updateField('heartRate', e.target.value)}
                        />
                        {formData.heartRate && (
                            <span className={`health-indicator ${hrStatus.color}`}>
                                {hrStatus.label}
                            </span>
                        )}
                    </div>
                    <div className="input-group">
                        <label className="input-label">{t('form.spo2')}</label>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="98"
                            value={formData.spo2}
                            onChange={e => updateField('spo2', e.target.value)}
                        />
                        {formData.spo2 && (
                            <span className={`health-indicator ${spo2Status.color}`}>
                                {spo2Status.label}
                            </span>
                        )}
                    </div>
                    <div className="input-group">
                        <label className="input-label">{t('form.temperature')}</label>
                        <input
                            className="input-field"
                            type="number"
                            step="0.1"
                            placeholder="98.6"
                            value={formData.temperature}
                            onChange={e => updateField('temperature', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Blood Sugar */}
            <div className="form-subsection">
                <div className="form-subsection-title">🩸 Blood Sugar</div>
                <div className="form-grid-3">
                    <div className="input-group">
                        <label className="input-label">{t('form.sugarFasting')}</label>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="90"
                            value={formData.sugarFasting}
                            onChange={e => updateField('sugarFasting', e.target.value)}
                        />
                        {formData.sugarFasting && (
                            <span className={`health-indicator ${sugarStatus.color}`}>
                                {sugarStatus.label}
                            </span>
                        )}
                    </div>
                    <div className="input-group">
                        <label className="input-label">{t('form.sugarPostMeal')}</label>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="140"
                            value={formData.sugarPostMeal}
                            onChange={e => updateField('sugarPostMeal', e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <label className="input-label">{t('form.respiratoryRate')}</label>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="16"
                            value={formData.respiratoryRate}
                            onChange={e => updateField('respiratoryRate', e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
