/**
 * seedData.js
 * Call seedTestData() once from the browser console or on app init to populate
 * localStorage with realistic demo reports.
 *
 *  Usage (browser console):
 *    import('/src/utils/seedData.js').then(m => m.seedTestData())
 *    — then refresh the page.
 */

export function seedTestData() {
    const reports = [
        {
            id: 'report_001',
            createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(), // 60 days ago
            // ── Personal Info ──────────────────────────────
            firstName: 'Arjun',
            lastName: 'Sharma',
            dateOfBirth: '1990-03-15',
            gender: 'Male',
            bloodGroup: 'O+',
            height: 175,
            weight: 72,
            // ── Vitals ─────────────────────────────────────
            bpSystolic: 118,
            bpDiastolic: 76,
            heartRate: 72,
            temperature: 98.6,
            respiratoryRate: 16,
            oxygenSaturation: 98,
            // ── Blood Sugar ────────────────────────────────
            fastingBloodSugar: 92,
            postprandialBloodSugar: 128,
            hba1c: 5.4,
            // ── Lab Results ────────────────────────────────
            hemoglobin: 14.5,
            wbcCount: 7200,
            plateletCount: 250000,
            totalCholesterol: 185,
            hdlCholesterol: 52,
            ldlCholesterol: 110,
            triglycerides: 140,
            creatinine: 0.95,
            uricAcid: 5.2,
            vitaminD: 32,
            vitaminB12: 420,
            tsh: 2.1,
            // ── Lifestyle ──────────────────────────────────
            smokingStatus: 'Never',
            alcoholConsumption: 'Occasional',
            exerciseFrequency: '3-4 days/week',
            sleepHours: 7,
            stressLevel: 'Low',
            dietType: 'Vegetarian',
            // ── Medical History ────────────────────────────
            existingConditions: 'None',
            currentMedications: 'None',
            allergies: 'None',
            familyHistory: 'Father – Hypertension',
            // ── Computed ───────────────────────────────────
            bmi: 23.5,
            healthScore: 89,
            notes: 'Annual wellness check. Patient in excellent health.',
        },

        {
            id: 'report_002',
            createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
            firstName: 'Priya',
            lastName: 'Mehta',
            dateOfBirth: '1985-08-22',
            gender: 'Female',
            bloodGroup: 'B+',
            height: 160,
            weight: 68,
            bpSystolic: 132,
            bpDiastolic: 86,
            heartRate: 84,
            temperature: 98.4,
            respiratoryRate: 18,
            oxygenSaturation: 97,
            fastingBloodSugar: 108,
            postprandialBloodSugar: 165,
            hba1c: 6.1,
            hemoglobin: 11.8,
            wbcCount: 8500,
            plateletCount: 220000,
            totalCholesterol: 215,
            hdlCholesterol: 44,
            ldlCholesterol: 138,
            triglycerides: 185,
            creatinine: 0.78,
            uricAcid: 4.8,
            vitaminD: 18,
            vitaminB12: 310,
            tsh: 3.8,
            smokingStatus: 'Never',
            alcoholConsumption: 'None',
            exerciseFrequency: '1-2 days/week',
            sleepHours: 6,
            stressLevel: 'High',
            dietType: 'Non-Vegetarian',
            existingConditions: 'Mild Hypertension, Anemia',
            currentMedications: 'Amlodipine 5mg',
            allergies: 'Penicillin',
            familyHistory: 'Mother – Type 2 Diabetes, Father – Hypertension',
            bmi: 26.6,
            healthScore: 62,
            notes: 'Follow-up required in 3 months. Monitor BP and blood sugar trends closely.',
        },

        {
            id: 'report_003',
            createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
            firstName: 'Rohan',
            lastName: 'Verma',
            dateOfBirth: '1998-12-05',
            gender: 'Male',
            bloodGroup: 'A+',
            height: 182,
            weight: 85,
            bpSystolic: 125,
            bpDiastolic: 82,
            heartRate: 68,
            temperature: 98.7,
            respiratoryRate: 15,
            oxygenSaturation: 99,
            fastingBloodSugar: 96,
            postprandialBloodSugar: 140,
            hba1c: 5.7,
            hemoglobin: 15.8,
            wbcCount: 6800,
            plateletCount: 275000,
            totalCholesterol: 172,
            hdlCholesterol: 58,
            ldlCholesterol: 98,
            triglycerides: 110,
            creatinine: 1.05,
            uricAcid: 6.1,
            vitaminD: 28,
            vitaminB12: 480,
            tsh: 1.9,
            smokingStatus: 'Never',
            alcoholConsumption: 'Occasional',
            exerciseFrequency: '5+ days/week',
            sleepHours: 8,
            stressLevel: 'Moderate',
            dietType: 'Mixed',
            existingConditions: 'Seasonal Allergies',
            currentMedications: 'Cetirizine (seasonal)',
            allergies: 'Dust, Pollen',
            familyHistory: 'No significant history',
            bmi: 25.7,
            healthScore: 82,
            notes: 'Sports physical — cleared for competitive activities.',
        },
    ]

    localStorage.setItem('medvault_reports', JSON.stringify(reports))
    console.log('✅ MedVault: 3 test reports seeded to localStorage!')
    console.log('   Report IDs:', reports.map(r => r.id))
    return reports
}

export function clearTestData() {
    localStorage.removeItem('medvault_reports')
    console.log('🗑️ MedVault: Test data cleared from localStorage.')
}
