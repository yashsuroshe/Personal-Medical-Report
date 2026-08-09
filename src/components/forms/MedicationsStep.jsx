import { useTranslation } from 'react-i18next'
import { MEDICATION_FREQUENCY } from '../../utils/constants'

export default function MedicationsStep({ formData, updateField }) {
    const { t } = useTranslation()

    const updateMed = (index, field, value) => {
        const meds = [...formData.medications]
        meds[index] = { ...meds[index], [field]: value }
        updateField('medications', meds)
    }

    const addMed = () => {
        updateField('medications', [
            ...formData.medications,
            { name: '', dosage: '', frequency: '', startDate: '', doctor: '' }
        ])
    }

    const removeMed = (index) => {
        if (formData.medications.length > 1) {
            updateField('medications', formData.medications.filter((_, i) => i !== index))
        }
    }

    return (
        <div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>
                List all medications you are currently taking. Include supplements and vitamins.
            </p>

            {formData.medications.map((med, i) => (
                <div key={i} className="dynamic-row" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="dynamic-row-header">
                        <span className="dynamic-row-number">Medication #{i + 1}</span>
                        {formData.medications.length > 1 && (
                            <button type="button" className="dynamic-row-remove" onClick={() => removeMed(i)}>
                                Remove
                            </button>
                        )}
                    </div>

                    <div className="form-grid">
                        <div className="input-group">
                            <label className="input-label">{t('form.medicationName')}</label>
                            <input
                                className="input-field"
                                type="text"
                                placeholder="e.g. Vitamin D3"
                                value={med.name}
                                onChange={e => updateMed(i, 'name', e.target.value)}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">{t('form.dosage')}</label>
                            <input
                                className="input-field"
                                type="text"
                                placeholder="e.g. 1000 IU"
                                value={med.dosage}
                                onChange={e => updateMed(i, 'dosage', e.target.value)}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">{t('form.frequency')}</label>
                            <select
                                className="input-field select-field"
                                value={med.frequency}
                                onChange={e => updateMed(i, 'frequency', e.target.value)}
                            >
                                <option value="">Select frequency</option>
                                {MEDICATION_FREQUENCY.map(f => (
                                    <option key={f.value} value={f.value}>{f.label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Prescribing Doctor</label>
                            <input
                                className="input-field"
                                type="text"
                                placeholder="Dr. name"
                                value={med.doctor}
                                onChange={e => updateMed(i, 'doctor', e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            ))}

            <button type="button" className="add-row-btn" onClick={addMed}>
                + {t('form.addMedication')}
            </button>
        </div>
    )
}
