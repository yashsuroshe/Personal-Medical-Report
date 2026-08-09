import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiUploadCloud, FiPlus, FiTrash2 } from 'react-icons/fi'
import { getLabValueStatus } from '../../utils/calculations'

const COMMON_TESTS = [
    { name: 'Hemoglobin', unit: 'g/dL', refLow: 12, refHigh: 17 },
    { name: 'WBC Count', unit: '×10³/μL', refLow: 4, refHigh: 11 },
    { name: 'RBC Count', unit: '×10⁶/μL', refLow: 4.5, refHigh: 5.5 },
    { name: 'Platelet Count', unit: '×10³/μL', refLow: 150, refHigh: 400 },
    { name: 'Total Cholesterol', unit: 'mg/dL', refLow: 0, refHigh: 200 },
    { name: 'HDL Cholesterol', unit: 'mg/dL', refLow: 40, refHigh: 60 },
    { name: 'LDL Cholesterol', unit: 'mg/dL', refLow: 0, refHigh: 100 },
    { name: 'Triglycerides', unit: 'mg/dL', refLow: 0, refHigh: 150 },
    { name: 'Creatinine', unit: 'mg/dL', refLow: 0.6, refHigh: 1.2 },
    { name: 'Urea', unit: 'mg/dL', refLow: 15, refHigh: 40 },
    { name: 'Uric Acid', unit: 'mg/dL', refLow: 3.5, refHigh: 7.2 },
    { name: 'SGOT (AST)', unit: 'U/L', refLow: 5, refHigh: 40 },
    { name: 'SGPT (ALT)', unit: 'U/L', refLow: 7, refHigh: 56 },
    { name: 'TSH', unit: 'μIU/mL', refLow: 0.4, refHigh: 4.0 },
    { name: 'T3', unit: 'ng/dL', refLow: 80, refHigh: 200 },
    { name: 'T4', unit: 'μg/dL', refLow: 4.5, refHigh: 12.5 },
    { name: 'Vitamin D', unit: 'ng/mL', refLow: 30, refHigh: 100 },
    { name: 'Vitamin B12', unit: 'pg/mL', refLow: 200, refHigh: 900 },
    { name: 'Iron', unit: 'μg/dL', refLow: 60, refHigh: 170 },
    { name: 'Calcium', unit: 'mg/dL', refLow: 8.5, refHigh: 10.5 },
    { name: 'HbA1c', unit: '%', refLow: 4, refHigh: 5.7 },
    { name: 'ESR', unit: 'mm/hr', refLow: 0, refHigh: 20 },
]

export default function LabResultsStep({ formData, updateField }) {
    const { t } = useTranslation()
    const [showUpload, setShowUpload] = useState(true)

    const labResults = formData.labResults || []

    const addLabResult = (test = null) => {
        const newResult = test
            ? { name: test.name, value: '', unit: test.unit, refLow: test.refLow, refHigh: test.refHigh }
            : { name: '', value: '', unit: '', refLow: '', refHigh: '' }
        updateField('labResults', [...labResults, newResult])
    }

    const updateLabResult = (index, field, value) => {
        const updated = [...labResults]
        updated[index] = { ...updated[index], [field]: value }
        updateField('labResults', updated)
    }

    const removeLabResult = (index) => {
        updateField('labResults', labResults.filter((_, i) => i !== index))
    }

    return (
        <div>
            {/* Upload Zone (placeholder for Phase 5 Gemini integration) */}
            <div className="upload-zone" onClick={() => setShowUpload(true)}>
                <FiUploadCloud style={{ fontSize: '2.5rem', color: 'var(--primary-400)' }} />
                <p style={{ fontWeight: 'var(--font-semibold)', color: 'var(--text-primary)', marginTop: 'var(--space-3)' }}>
                    {t('report.uploadLab')}
                </p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    {t('report.uploadDesc')}
                </p>
                <span className="badge badge-info" style={{ marginTop: 'var(--space-2)' }}>
                    AI extraction coming in Phase 5
                </span>
            </div>

            {/* Quick Add Common Tests */}
            <div className="form-subsection">
                <div className="form-subsection-title">🧪 Quick Add Common Tests</div>
                <div className="condition-tags">
                    {COMMON_TESTS.map(test => {
                        const alreadyAdded = labResults.some(r => r.name === test.name)
                        return (
                            <button
                                key={test.name}
                                type="button"
                                className={`condition-tag ${alreadyAdded ? 'selected' : ''}`}
                                onClick={() => !alreadyAdded && addLabResult(test)}
                                disabled={alreadyAdded}
                            >
                                {alreadyAdded ? '✓ ' : '+ '}{test.name}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Lab Results Table */}
            {labResults.length > 0 && (
                <div className="form-subsection">
                    <div className="form-subsection-title">📊 Lab Values</div>
                    <div className="lab-results-table">
                        <div className="lab-table-header">
                            <span>Test Name</span>
                            <span>Value</span>
                            <span>Unit</span>
                            <span>Ref. Range</span>
                            <span>Status</span>
                            <span></span>
                        </div>
                        {labResults.map((result, i) => {
                            const status = getLabValueStatus(result.value, result.refLow, result.refHigh)
                            return (
                                <div key={i} className="lab-table-row">
                                    <input
                                        className="input-field"
                                        placeholder="Test name"
                                        value={result.name}
                                        onChange={e => updateLabResult(i, 'name', e.target.value)}
                                    />
                                    <input
                                        className="input-field"
                                        type="number"
                                        placeholder="Value"
                                        value={result.value}
                                        onChange={e => updateLabResult(i, 'value', e.target.value)}
                                    />
                                    <input
                                        className="input-field"
                                        placeholder="Unit"
                                        value={result.unit}
                                        onChange={e => updateLabResult(i, 'unit', e.target.value)}
                                        style={{ maxWidth: '100px' }}
                                    />
                                    <span className="lab-ref-range">
                                        {result.refLow}–{result.refHigh}
                                    </span>
                                    <span className={`badge badge-${status.status === 'normal' ? 'normal' : status.color === 'warning' ? 'caution' : 'critical'}`}>
                                        {result.value ? (status.status === 'normal' ? 'Normal' : status.status === 'high' ? 'High' : status.status === 'low' ? 'Low' : '--') : '--'}
                                    </span>
                                    <button
                                        type="button"
                                        className="dynamic-row-remove"
                                        onClick={() => removeLabResult(i)}
                                    >
                                        <FiTrash2 />
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}

            {/* Manual Add */}
            <button type="button" className="add-row-btn" onClick={() => addLabResult()} style={{ marginTop: 'var(--space-4)' }}>
                <FiPlus /> Add Custom Lab Test
            </button>
        </div>
    )
}
