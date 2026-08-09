import { useTranslation } from 'react-i18next'
import { COMMON_CONDITIONS } from '../../utils/constants'

export default function MedicalHistoryStep({ formData, updateField }) {
    const { t } = useTranslation()

    const toggleCondition = (condition) => {
        const current = formData.conditions || []
        if (current.includes(condition)) {
            updateField('conditions', current.filter(c => c !== condition))
        } else {
            updateField('conditions', [...current, condition])
        }
    }

    const updateSurgery = (index, field, value) => {
        const surgeries = [...formData.pastSurgeries]
        surgeries[index] = { ...surgeries[index], [field]: value }
        updateField('pastSurgeries', surgeries)
    }

    const addSurgery = () => {
        updateField('pastSurgeries', [...formData.pastSurgeries, { name: '', date: '' }])
    }

    const removeSurgery = (index) => {
        if (formData.pastSurgeries.length > 1) {
            updateField('pastSurgeries', formData.pastSurgeries.filter((_, i) => i !== index))
        }
    }

    return (
        <div>
            {/* Pre-existing Conditions */}
            <div className="form-subsection-title">🏥 Pre-existing Conditions</div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
                Select all that apply:
            </p>
            <div className="condition-tags">
                {COMMON_CONDITIONS.map(condition => (
                    <button
                        key={condition}
                        type="button"
                        className={`condition-tag ${(formData.conditions || []).includes(condition) ? 'selected' : ''}`}
                        onClick={() => toggleCondition(condition)}
                    >
                        {condition}
                    </button>
                ))}
            </div>

            {/* Custom Conditions */}
            <div className="input-group" style={{ marginTop: 'var(--space-4)' }}>
                <label className="input-label">Other conditions (comma separated)</label>
                <input
                    className="input-field"
                    type="text"
                    placeholder="e.g. Celiac disease, Sleep apnea"
                    value={formData.customConditions}
                    onChange={e => updateField('customConditions', e.target.value)}
                />
            </div>

            {/* Past Surgeries */}
            <div className="form-subsection">
                <div className="form-subsection-title">🔪 Past Surgeries</div>
                {formData.pastSurgeries.map((surgery, i) => (
                    <div key={i} className="dynamic-row" style={{ gridTemplateColumns: '1fr 1fr auto' }}>
                        <div className="input-group">
                            <label className="input-label">Surgery Name</label>
                            <input
                                className="input-field"
                                type="text"
                                placeholder="e.g. Appendectomy"
                                value={surgery.name}
                                onChange={e => updateSurgery(i, 'name', e.target.value)}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Date</label>
                            <input
                                className="input-field"
                                type="date"
                                value={surgery.date}
                                onChange={e => updateSurgery(i, 'date', e.target.value)}
                            />
                        </div>
                        {formData.pastSurgeries.length > 1 && (
                            <button
                                type="button"
                                className="dynamic-row-remove"
                                onClick={() => removeSurgery(i)}
                                style={{ alignSelf: 'flex-end', marginBottom: 'var(--space-2)' }}
                            >
                                Remove
                            </button>
                        )}
                    </div>
                ))}
                <button type="button" className="add-row-btn" onClick={addSurgery}>
                    + Add Surgery
                </button>
            </div>

            {/* Family History */}
            <div className="form-subsection">
                <div className="form-subsection-title">👨‍👩‍👧‍👦 Family Medical History</div>
                <div className="input-group">
                    <textarea
                        className="input-field"
                        rows={3}
                        placeholder="e.g. Father — Diabetes, Mother — Hypertension"
                        value={formData.familyHistory}
                        onChange={e => updateField('familyHistory', e.target.value)}
                        style={{ resize: 'vertical' }}
                    />
                </div>
            </div>

            {/* Vaccinations */}
            <div className="form-subsection">
                <div className="form-subsection-title">💉 Vaccination / Immunization Records</div>
                <div className="input-group">
                    <textarea
                        className="input-field"
                        rows={3}
                        placeholder="e.g. COVID-19 (Covishield, 2 doses), Hepatitis B, Flu shot 2025"
                        value={formData.vaccinations}
                        onChange={e => updateField('vaccinations', e.target.value)}
                        style={{ resize: 'vertical' }}
                    />
                </div>
            </div>
        </div>
    )
}
