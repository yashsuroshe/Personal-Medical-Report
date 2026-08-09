import { useTranslation } from 'react-i18next'
import { ALLERGY_TYPES, SEVERITY_OPTIONS } from '../../utils/constants'

export default function AllergiesStep({ formData, updateField }) {
    const { t } = useTranslation()

    const updateAllergy = (index, field, value) => {
        const allergies = [...formData.allergies]
        allergies[index] = { ...allergies[index], [field]: value }
        updateField('allergies', allergies)
    }

    const addAllergy = () => {
        updateField('allergies', [
            ...formData.allergies,
            { type: '', name: '', severity: '' }
        ])
    }

    const removeAllergy = (index) => {
        if (formData.allergies.length > 1) {
            updateField('allergies', formData.allergies.filter((_, i) => i !== index))
        }
    }

    return (
        <div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>
                List any known allergies — drug, food, or environmental. Specify severity for each.
            </p>

            {formData.allergies.map((allergy, i) => (
                <div key={i} className="dynamic-row" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="dynamic-row-header">
                        <span className="dynamic-row-number">Allergy #{i + 1}</span>
                        {formData.allergies.length > 1 && (
                            <button type="button" className="dynamic-row-remove" onClick={() => removeAllergy(i)}>
                                Remove
                            </button>
                        )}
                    </div>

                    <div className="form-grid-3">
                        <div className="input-group">
                            <label className="input-label">{t('form.allergyType')}</label>
                            <select
                                className="input-field select-field"
                                value={allergy.type}
                                onChange={e => updateAllergy(i, 'type', e.target.value)}
                            >
                                <option value="">Select type</option>
                                {ALLERGY_TYPES.map(at => (
                                    <option key={at.value} value={at.value}>{at.label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="input-group">
                            <label className="input-label">{t('form.allergyName')}</label>
                            <input
                                className="input-field"
                                type="text"
                                placeholder="e.g. Penicillin"
                                value={allergy.name}
                                onChange={e => updateAllergy(i, 'name', e.target.value)}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">{t('form.severity')}</label>
                            <select
                                className="input-field select-field"
                                value={allergy.severity}
                                onChange={e => updateAllergy(i, 'severity', e.target.value)}
                            >
                                <option value="">Select severity</option>
                                {SEVERITY_OPTIONS.map(s => (
                                    <option key={s.value} value={s.value}>{s.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            ))}

            <button type="button" className="add-row-btn" onClick={addAllergy}>
                + {t('form.addAllergy')}
            </button>
        </div>
    )
}
