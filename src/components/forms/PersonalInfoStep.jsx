import { useTranslation } from 'react-i18next'
import { GENDER_OPTIONS, BLOOD_GROUP_OPTIONS } from '../../utils/constants'

export default function PersonalInfoStep({ formData, updateField, errors }) {
    const { t } = useTranslation()

    return (
        <div>
            <div className="form-grid">
                {/* Full Name */}
                <div className="input-group">
                    <label className="input-label">
                        {t('form.fullName')} <span className="required">*</span>
                    </label>
                    <input
                        className={`input-field ${errors.fullName ? 'error' : ''}`}
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.fullName}
                        onChange={e => updateField('fullName', e.target.value)}
                    />
                    {errors.fullName && <span className="input-error-msg">{errors.fullName}</span>}
                </div>

                {/* Date of Birth */}
                <div className="input-group">
                    <label className="input-label">
                        {t('form.dateOfBirth')} <span className="required">*</span>
                    </label>
                    <input
                        className={`input-field ${errors.dateOfBirth ? 'error' : ''}`}
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={e => updateField('dateOfBirth', e.target.value)}
                    />
                    {formData.age !== null && (
                        <span className="input-helper">
                            {t('form.age')}: <strong>{formData.age} years</strong>
                        </span>
                    )}
                    {errors.dateOfBirth && <span className="input-error-msg">{errors.dateOfBirth}</span>}
                </div>

                {/* Gender */}
                <div className="input-group">
                    <label className="input-label">{t('form.gender')}</label>
                    <select
                        className="input-field select-field"
                        value={formData.gender}
                        onChange={e => updateField('gender', e.target.value)}
                    >
                        <option value="">Select gender</option>
                        {GENDER_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>

                {/* Blood Group */}
                <div className="input-group">
                    <label className="input-label">{t('form.bloodGroup')}</label>
                    <select
                        className="input-field select-field"
                        value={formData.bloodGroup}
                        onChange={e => updateField('bloodGroup', e.target.value)}
                    >
                        <option value="">Select blood group</option>
                        {BLOOD_GROUP_OPTIONS.map(bg => (
                            <option key={bg} value={bg}>{bg}</option>
                        ))}
                    </select>
                </div>

                {/* Phone */}
                <div className="input-group">
                    <label className="input-label">{t('form.phone')}</label>
                    <input
                        className="input-field"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={e => updateField('phone', e.target.value)}
                    />
                </div>

                {/* Email */}
                <div className="input-group">
                    <label className="input-label">{t('form.email')}</label>
                    <input
                        className={`input-field ${errors.email ? 'error' : ''}`}
                        type="email"
                        placeholder="rahul@example.com"
                        value={formData.email}
                        onChange={e => updateField('email', e.target.value)}
                    />
                    {errors.email && <span className="input-error-msg">{errors.email}</span>}
                </div>

                {/* Emergency Contact */}
                <div className="input-group form-full">
                    <label className="input-label">{t('form.emergencyContact')}</label>
                    <input
                        className="input-field"
                        type="text"
                        placeholder="Contact name & phone number"
                        value={formData.emergencyContact}
                        onChange={e => updateField('emergencyContact', e.target.value)}
                    />
                </div>
            </div>
        </div>
    )
}
