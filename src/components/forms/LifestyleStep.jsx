import { useTranslation } from 'react-i18next'
import { SMOKING_OPTIONS, ALCOHOL_OPTIONS, EXERCISE_OPTIONS, DIET_OPTIONS } from '../../utils/constants'

export default function LifestyleStep({ formData, updateField }) {
    const { t } = useTranslation()

    return (
        <div>
            <div className="form-grid">
                {/* Smoking Status */}
                <div className="input-group">
                    <label className="input-label">{t('form.smokingStatus')}</label>
                    <select
                        className="input-field select-field"
                        value={formData.smokingStatus}
                        onChange={e => updateField('smokingStatus', e.target.value)}
                    >
                        <option value="">Select status</option>
                        {SMOKING_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>

                {/* Alcohol Consumption */}
                <div className="input-group">
                    <label className="input-label">{t('form.alcoholConsumption')}</label>
                    <select
                        className="input-field select-field"
                        value={formData.alcoholConsumption}
                        onChange={e => updateField('alcoholConsumption', e.target.value)}
                    >
                        <option value="">Select level</option>
                        {ALCOHOL_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>

                {/* Exercise */}
                <div className="input-group">
                    <label className="input-label">{t('form.exerciseFrequency')}</label>
                    <select
                        className="input-field select-field"
                        value={formData.exerciseFrequency}
                        onChange={e => updateField('exerciseFrequency', e.target.value)}
                    >
                        <option value="">Select frequency</option>
                        {EXERCISE_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>

                {/* Diet */}
                <div className="input-group">
                    <label className="input-label">{t('form.dietType')}</label>
                    <select
                        className="input-field select-field"
                        value={formData.dietType}
                        onChange={e => updateField('dietType', e.target.value)}
                    >
                        <option value="">Select diet</option>
                        {DIET_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>

                {/* Sleep Hours */}
                <div className="input-group">
                    <label className="input-label">{t('form.sleepHours')}</label>
                    <input
                        className="input-field"
                        type="number"
                        min="1"
                        max="16"
                        placeholder="7"
                        value={formData.sleepHours}
                        onChange={e => updateField('sleepHours', e.target.value)}
                    />
                    {formData.sleepHours && (
                        <span className={`health-indicator ${Number(formData.sleepHours) >= 6 && Number(formData.sleepHours) <= 9 ? 'success' : 'warning'}`}>
                            {Number(formData.sleepHours) >= 6 && Number(formData.sleepHours) <= 9 ? '✓ Healthy' : '⚠ Suboptimal'}
                        </span>
                    )}
                </div>
            </div>

            {/* Stress Level Slider */}
            <div className="form-subsection">
                <div className="form-subsection-title">🧠 {t('form.stressLevel')}</div>
                <div className="stress-slider-container">
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={formData.stressLevel || 3}
                        onChange={e => updateField('stressLevel', Number(e.target.value))}
                        className="stress-slider"
                    />
                    <div className="stress-labels">
                        <span>1 — Low Stress</span>
                        <span style={{ fontWeight: 'var(--font-bold)', color: 'var(--text-primary)', fontSize: 'var(--text-lg)' }}>
                            {formData.stressLevel || 3}/10
                        </span>
                        <span>10 — High Stress</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
