// ============================================================
// Constants — Dropdown options & reference data
// ============================================================

export const GENDER_OPTIONS = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' },
]

export const BLOOD_GROUP_OPTIONS = [
    'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-',
]

export const SMOKING_OPTIONS = [
    { value: 'never', label: 'Never' },
    { value: 'former', label: 'Former Smoker' },
    { value: 'current', label: 'Current Smoker' },
]

export const ALCOHOL_OPTIONS = [
    { value: 'none', label: 'None' },
    { value: 'occasional', label: 'Occasional' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'heavy', label: 'Heavy' },
]

export const EXERCISE_OPTIONS = [
    { value: 'none', label: 'No Exercise' },
    { value: 'rarely', label: 'Rarely (1-2 times/month)' },
    { value: 'moderate', label: 'Moderate (2-3 times/week)' },
    { value: 'regular', label: 'Regular (4-5 times/week)' },
    { value: 'daily', label: 'Daily' },
]

export const DIET_OPTIONS = [
    { value: 'omnivore', label: 'Omnivore' },
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'keto', label: 'Keto' },
    { value: 'other', label: 'Other' },
]

export const MEDICATION_FREQUENCY = [
    { value: 'once-daily', label: 'Once daily' },
    { value: 'twice-daily', label: 'Twice daily' },
    { value: 'thrice-daily', label: 'Three times daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'as-needed', label: 'As needed' },
]

export const ALLERGY_TYPES = [
    { value: 'drug', label: 'Drug' },
    { value: 'food', label: 'Food' },
    { value: 'environmental', label: 'Environmental' },
    { value: 'other', label: 'Other' },
]

export const SEVERITY_OPTIONS = [
    { value: 'mild', label: 'Mild' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'severe', label: 'Severe' },
]

export const COMMON_CONDITIONS = [
    'Diabetes', 'Hypertension', 'Asthma', 'Heart Disease', 'Thyroid Disorder',
    'Arthritis', 'COPD', 'Kidney Disease', 'Liver Disease', 'Cancer',
    'Depression', 'Anxiety', 'Epilepsy', 'Migraine', 'PCOS',
    'Anemia', 'Tuberculosis', 'HIV/AIDS', 'Hepatitis', 'None',
]

export const FORM_STEPS = [
    { id: 'personal', labelKey: 'form.personalInfo', icon: 'user' },
    { id: 'vitals', labelKey: 'form.vitals', icon: 'activity' },
    { id: 'history', labelKey: 'form.medicalHistory', icon: 'clipboard' },
    { id: 'medications', labelKey: 'form.medications', icon: 'pill' },
    { id: 'allergies', labelKey: 'form.allergies', icon: 'alert' },
    { id: 'lab', labelKey: 'form.labResults', icon: 'flask' },
    { id: 'lifestyle', labelKey: 'form.lifestyle', icon: 'heart' },
    { id: 'review', labelKey: 'form.review', icon: 'check' },
]

export const INITIAL_REPORT_DATA = {
    // Personal Info
    fullName: '',
    dateOfBirth: '',
    age: null,
    gender: '',
    bloodGroup: '',
    phone: '',
    email: '',
    emergencyContact: '',
    profilePhoto: null,

    // Vitals
    height: '',
    weight: '',
    bmi: null,
    bpSystolic: '',
    bpDiastolic: '',
    heartRate: '',
    temperature: '',
    spo2: '',
    respiratoryRate: '',
    sugarFasting: '',
    sugarPostMeal: '',

    // Medical History
    conditions: [],
    customConditions: '',
    pastSurgeries: [{ name: '', date: '' }],
    familyHistory: '',
    vaccinations: '',

    // Medications
    medications: [{ name: '', dosage: '', frequency: '', startDate: '', doctor: '' }],

    // Allergies
    allergies: [{ type: '', name: '', severity: '' }],

    // Lab Results
    labResults: [],

    // Lifestyle
    smokingStatus: '',
    alcoholConsumption: '',
    exerciseFrequency: '',
    dietType: '',
    sleepHours: '',
    stressLevel: 3,

    // Meta
    doctorNotes: '',
    createdAt: null,
    updatedAt: null,
}
