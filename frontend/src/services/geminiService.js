// src/services/geminiService.js
// Note: We are keeping the file and function name the same for now so we don't break App.jsx imports, 
// but this is actually using the Local Ollama API (medllama2)

// Using Vite proxy to bypass CORS issues when connecting to local Ollama (11434)
const API_URL = "/ollama-api/api/generate";

export async function generateSoapNotes(transcriptText) {
  const prompt = "You are an expert clinical AI assisting a doctor in an Indian hospital.\n" +
"Your task is to take the following raw, code-switched (Hindi/English/Regional) doctor-patient consultation transcript and produce a highly structured SOAP note in pure English.\n\n" +
"Additionally, based strictly on the Subjective and Objective findings, provide a Differential Diagnosis (DDx) list.\n\n" +
"The output MUST be a valid JSON object matching exactly this schema:\n" +
"{\n" +
'  "subjective": "Summarize the patient\'s chief complaint, history of present illness, past medical history, etc.",\n' +
'  "objective": "Summarize vitals, physical examination findings, and test results mentioned.",\n' +
'  "assessment": "Provide the main assessment or primary diagnosis.",\n' +
'  "plan": "Detail the treatment plan, medications prescribed, and follow-up instructions.",\n' +
'  "differential_diagnosis": [\n' +
"    {\n" +
'      "condition": "Name of possible condition",\n' +
'      "reasoning": "Brief medical reasoning based on the transcript"\n' +
"    }\n" +
"  ]\n" +
"}\n\n" +
"DO NOT wrap the response in markdown blocks (e.g., no ```json). Return purely the JSON object matching the exact schema above.\n\n" +
"Transcript:\n" +
"\"" + transcriptText + "\"";

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: "medllama2",
        prompt: prompt,
        format: "json", // Enforces JSON output from Ollama
        stream: false,
        options: {
            temperature: 0.2
        }
      })
    });

    if (!response.ok) {
        throw new Error("Ollama API Error: " + response.status);
    }

    const data = await response.json();
    const rawText = data.response;
    
    if (!rawText) throw new Error("No response from Ollama.");

    try {
        const parsed = JSON.parse(rawText);
        return parsed;
    } catch (parseError) {
        console.error("Failed to parse JSON from Ollama:", rawText);
        throw new Error("Ollama returned malformed JSON. Prompt might need adjustment for this model.");
    }
  } catch (err) {
    console.error("Local LLM Service Error:", err);
    throw err;
  }
}
