// ============================================================
// Health Calculations Engine
// BMI, BP status, blood sugar, SpO2, health score
// ============================================================

/**
 * Calculate BMI from height (cm) and weight (kg)
 */
export function calculateBMI(heightCm, weightKg) {
    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) return null
    const heightM = heightCm / 100
    const bmi = weightKg / (heightM * heightM)
    return Math.round(bmi * 10) / 10
}

/**
 * Classify BMI category
 */
export function getBMICategory(bmi) {
    if (!bmi) return { category: 'unknown', color: 'neutral', label: 'N/A' }
    if (bmi < 18.5) return { category: 'underweight', color: 'warning', label: 'Underweight' }
    if (bmi < 25) return { category: 'normal', color: 'success', label: 'Normal' }
    if (bmi < 30) return { category: 'overweight', color: 'warning', label: 'Overweight' }
    return { category: 'obese', color: 'danger', label: 'Obese' }
}

/**
 * Classify blood pressure
 */
export function getBPStatus(systolic, diastolic) {
    if (!systolic || !diastolic) return { category: 'unknown', color: 'neutral', label: 'N/A' }
    if (systolic < 120 && diastolic < 80) return { category: 'normal', color: 'success', label: 'Normal' }
    if (systolic < 130 && diastolic < 80) return { category: 'elevated', color: 'warning', label: 'Elevated' }
    if (systolic < 140 || diastolic < 90) return { category: 'hypertension1', color: 'warning', label: 'Hypertension Stage 1' }
    if (systolic >= 140 || diastolic >= 90) return { category: 'hypertension2', color: 'danger', label: 'Hypertension Stage 2' }
    if (systolic > 180 || diastolic > 120) return { category: 'crisis', color: 'danger', label: 'Hypertensive Crisis' }
    return { category: 'unknown', color: 'neutral', label: 'N/A' }
}

/**
 * Classify blood sugar (fasting)
 */
export function getBloodSugarStatus(fastingMgDl) {
    if (!fastingMgDl) return { category: 'unknown', color: 'neutral', label: 'N/A' }
    if (fastingMgDl < 70) return { category: 'low', color: 'danger', label: 'Low (Hypoglycemia)' }
    if (fastingMgDl <= 99) return { category: 'normal', color: 'success', label: 'Normal' }
    if (fastingMgDl <= 125) return { category: 'prediabetic', color: 'warning', label: 'Pre-diabetic' }
    return { category: 'diabetic', color: 'danger', label: 'Diabetic' }
}

/**
 * Classify SpO2
 */
export function getSpO2Status(spo2) {
    if (!spo2) return { category: 'unknown', color: 'neutral', label: 'N/A' }
    if (spo2 >= 95) return { category: 'normal', color: 'success', label: 'Normal' }
    if (spo2 >= 90) return { category: 'low', color: 'warning', label: 'Below Normal' }
    return { category: 'critical', color: 'danger', label: 'Critical' }
}

/**
 * Classify heart rate
 */
export function getHeartRateStatus(bpm) {
    if (!bpm) return { category: 'unknown', color: 'neutral', label: 'N/A' }
    if (bpm < 60) return { category: 'bradycardia', color: 'warning', label: 'Bradycardia' }
    if (bpm <= 100) return { category: 'normal', color: 'success', label: 'Normal' }
    return { category: 'tachycardia', color: 'warning', label: 'Tachycardia' }
}

/**
 * Calculate age from date of birth
 */
export function calculateAge(dob) {
    if (!dob) return null
    const today = new Date()
    const birth = new Date(dob)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--
    }
    return age
}

/**
 * Composite Health Score (0–100)
 * Weighted average of vitals + lifestyle factors
 */
export function calculateHealthScore(data) {
    let score = 100
    let factors = 0

    // BMI (20% weight)
    if (data.height && data.weight) {
        const bmi = calculateBMI(data.height, data.weight)
        const bmiCat = getBMICategory(bmi)
        if (bmiCat.category === 'normal') score -= 0
        else if (bmiCat.category === 'overweight' || bmiCat.category === 'underweight') score -= 8
        else score -= 15
        factors++
    }

    // Blood Pressure (20% weight)
    if (data.bpSystolic && data.bpDiastolic) {
        const bp = getBPStatus(data.bpSystolic, data.bpDiastolic)
        if (bp.category === 'normal') score -= 0
        else if (bp.category === 'elevated') score -= 5
        else if (bp.category === 'hypertension1') score -= 12
        else score -= 20
        factors++
    }

    // Heart Rate (10%)
    if (data.heartRate) {
        const hr = getHeartRateStatus(data.heartRate)
        if (hr.category === 'normal') score -= 0
        else score -= 7
        factors++
    }

    // SpO2 (15%)
    if (data.spo2) {
        const sp = getSpO2Status(data.spo2)
        if (sp.category === 'normal') score -= 0
        else if (sp.category === 'low') score -= 10
        else score -= 20
        factors++
    }

    // Blood Sugar (15%)
    if (data.sugarFasting) {
        const bs = getBloodSugarStatus(data.sugarFasting)
        if (bs.category === 'normal') score -= 0
        else if (bs.category === 'prediabetic') score -= 8
        else score -= 15
        factors++
    }

    // Lifestyle - Smoking (5%)
    if (data.smokingStatus === 'current') score -= 10
    else if (data.smokingStatus === 'former') score -= 3

    // Lifestyle - Exercise (5%)
    if (data.exerciseFrequency === 'none') score -= 8
    else if (data.exerciseFrequency === 'rarely') score -= 4

    // Lifestyle - Sleep (5%)
    if (data.sleepHours) {
        if (data.sleepHours < 5 || data.sleepHours > 10) score -= 6
        else if (data.sleepHours < 6 || data.sleepHours > 9) score -= 3
    }

    // Lifestyle - Stress (5%)
    if (data.stressLevel) {
        if (data.stressLevel > 7) score -= 6
        else if (data.stressLevel > 5) score -= 3
    }

    return Math.max(0, Math.min(100, Math.round(score)))
}

/**
 * Compare a lab value against a reference range
 */
export function getLabValueStatus(value, refLow, refHigh) {
    if (value == null || refLow == null || refHigh == null) {
        return { status: 'unknown', color: 'neutral' }
    }
    const num = parseFloat(value)
    if (isNaN(num)) return { status: 'unknown', color: 'neutral' }
    if (num < refLow) return { status: 'low', color: num < refLow * 0.7 ? 'danger' : 'warning' }
    if (num > refHigh) return { status: 'high', color: num > refHigh * 1.3 ? 'danger' : 'warning' }
    return { status: 'normal', color: 'success' }
}
