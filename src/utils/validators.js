// ============================================================
// Form Validation Helpers
// ============================================================

export function validateRequired(value, fieldName) {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
        return `${fieldName} is required`
    }
    return null
}

export function validateEmail(email) {
    if (!email) return 'Email is required'
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!re.test(email)) return 'Please enter a valid email address'
    return null
}

export function validatePhone(phone) {
    if (!phone) return null // optional
    const re = /^[\d\s\-+()]{7,15}$/
    if (!re.test(phone)) return 'Please enter a valid phone number'
    return null
}

export function validateRange(value, min, max, fieldName) {
    if (value === '' || value == null) return null
    const num = parseFloat(value)
    if (isNaN(num)) return `${fieldName} must be a number`
    if (num < min || num > max) return `${fieldName} must be between ${min} and ${max}`
    return null
}

export function validateDate(dateStr, fieldName) {
    if (!dateStr) return `${fieldName} is required`
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return `Please enter a valid ${fieldName.toLowerCase()}`
    if (date > new Date()) return `${fieldName} cannot be in the future`
    return null
}

/**
 * Validate an entire step's fields
 * @param {Object} data - form data
 * @param {Array} rules - array of { field, label, validators: [fn] }
 * @returns {Object} errors keyed by field name
 */
export function validateStep(data, rules) {
    const errors = {}
    for (const rule of rules) {
        for (const validator of rule.validators) {
            const error = validator(data[rule.field], rule.label)
            if (error) {
                errors[rule.field] = error
                break
            }
        }
    }
    return errors
}
