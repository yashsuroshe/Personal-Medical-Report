import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize only if the API key is present in the environment variables
const apiKey = import.meta.env.VITE_GEMINI_API_KEY
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null

/**
 * Extracts structured medical data from a report image file base64 string.
 * @param {string} base64Image - The base64 data of the file (without the data:image/xxx;base64, prefix)
 * @param {string} mimeType - e.g., 'image/jpeg', 'application/pdf'
 * @returns {Promise<Object>} JSON containing the extracted data fields matching the app's state.
 */
export async function extractDataFromReport(base64Image, mimeType) {
    if (!genAI) {
        throw new Error('VITE_GEMINI_API_KEY is not defined in the environment.')
    }

    // Use the flash model which is multimodal and fast
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const prompt = `
    You are an expert medical data extraction assistant. 
    Analyze this medical/lab report and extract the following patient information. 
    Return the response ONLY as a valid JSON object. Do not include markdown formatting or backticks.
    If a value is not found, leave the field empty or null.
    
    Expected JSON schema fields:
    {
      "firstName": "String",
      "lastName": "String",
      "dateOfBirth": "YYYY-MM-DD",
      "gender": "Male" or "Female" or "Other",
      "bloodGroup": "e.g. O+, A-, etc.",
      "weight": Number (in kg),
      "height": Number (in cm),
      "bpSystolic": Number,
      "bpDiastolic": Number,
      "heartRate": Number,
      "temperature": Number (in fahrenheit),
      "respiratoryRate": Number,
      "oxygenSaturation": Number,
      "fastingBloodSugar": Number,
      "postprandialBloodSugar": Number,
      "hba1c": Number,
      "hemoglobin": Number,
      "wbcCount": Number,
      "plateletCount": Number,
      "totalCholesterol": Number,
      "hdlCholesterol": Number,
      "ldlCholesterol": Number,
      "triglycerides": Number,
      "creatinine": Number,
      "uricAcid": Number,
      "tsh": Number,
      "vitaminD": Number,
      "vitaminB12": Number
    }
  `

    const imagePart = {
        inlineData: {
            data: base64Image,
            mimeType: mimeType
        }
    }

    try {
        const result = await model.generateContent([prompt, imagePart])
        const responseText = result.response.text()

        // Clean up potential markdown formatting if Gemini includes it despite instructions
        const cleanedText = responseText.replace(/```json/gi, '').replace(/```/gi, '').trim()

        return JSON.parse(cleanedText)
    } catch (error) {
        console.error('Gemini Vision API Error:', error)
        throw new Error('Failed to extract data from the image.')
    }
}

/**
 * Chat with the patient report as context.
 * @param {Object} reportData - The entire patient report JSON from the app state
 * @param {string} userMessage - The user's question
 * @returns {Promise<string>} The AI's response text
 */
export async function chatAboutReport(reportData, userMessage) {
    if (!genAI) {
        throw new Error('VITE_GEMINI_API_KEY is not defined in the environment.')
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    // Construct context by stringifying the report 
    // Omit unnecessary long IDs
    const contextData = { ...reportData }
    delete contextData.id

    const systemPrompt = `
    You are MedVault AI, an expert, empathetic, and professional AI medical assistant talking directly to a patient.
    You must abide by the following rules:
    1. Base all your answers strictly on the patient's provided 'Report Data Context' below.
    2. Be concise but highly reassuring. Keep answers under 4 sentences if possible.
    3. Always clarify that you are an AI assistant for informational purposes, and advise consulting a real doctor for severe concerns.
    4. If they ask about something not in the report data, politely inform them that you only have access to the current report.
    
    --- Report Data Context ---
    ${JSON.stringify(contextData, null, 2)}
    ---------------------------
  `

    try {
        // We send a single prompt combining system instructions and the user query
        // (Or we could use startChat for a true multi-turn history, but this works well for a basic widget)
        const prompt = `${systemPrompt}\n\nPatient Query: "${userMessage}"\nMedVault AI Response:`

        const result = await model.generateContent(prompt)
        return result.response.text()
    } catch (error) {
        console.error('Gemini Chat API Error:', error)
        throw new Error('Failed to communicate with AI.')
    }
}
