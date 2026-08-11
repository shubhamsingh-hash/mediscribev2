import requests
import json

def generate_clinical_notes(transcript_text: str):
    url = "http://localhost:11434/api/generate"
    
    prompt = f"""### INSTRUCTIONS ###
You are an expert clinical AI. Your task is to analyze the provided doctor-patient consultation transcript and generate a structured SOAP note in English.

### CONSTRAINTS ###
1. BASE YOUR RESPONSE ONLY ON THE TRANSCRIPT PROVIDED. Do not use outside knowledge or the example data.
2. If the transcript contains no relevant clinical information (e.g., just greetings like "Hi/Hello"), you MUST return empty strings ("") for all clinical fields.
3. Provide at least 2 Differential Diagnoses (DDx) based strictly on the extracted Subjective and Objective findings.
4. Output MUST be a pure JSON object. No markdown, no preamble.

### SCHEMA EXAMPLE (FOR FORMATTING ONLY - DO NOT USE THIS CONTENT) ###
{{
  "subjective": "Patient complains of chest pain for 3 days.",
  "objective": "BP 130/80, HR 95.",
  "assessment": "Likely costochondritis or musculoskeletal pain.",
  "plan": "Prescribed Ibuprofen 400mg. Follow up in 1 week.",
  "differential_diagnosis": [
    {{
      "condition": "Condition Name",
      "reasoning": "Reason summary"
    }}
  ]
}}

### TRANSCRIPT TO PROCESS ###
"{transcript_text}"
"""

    payload = {
        "model": "llama3.2",
        "prompt": prompt,
        "format": "json",
        "stream": False,
        "options": {
            "temperature": 0.2
        }
    }
    
    response = requests.post(url, json=payload)
    if response.status_code != 200:
        raise Exception(f"Failed to communicate with local Ollama: {response.text}")
        
    data = response.json()
    raw_text = data.get("response", "")
    
    try:
        return json.loads(raw_text)
    except Exception as e:
        print("Failed to parse JSON from MedLLaMA2:", raw_text)
        return {{}}

def update_clinical_ddx(soap_data: dict):
    url = "http://localhost:11434/api/generate"
    
    soap_json_str = json.dumps(soap_data, indent=2)
    prompt = f"""### INSTRUCTIONS ###
You are an expert clinical AI. The doctor has updated the clinical notes. Your task is to provide an updated list of Differential Diagnoses (DDx) based strictly on the provided SOAP notes.

### CONSTRAINTS ###
1. If the SOAP notes are empty or contain no relevant medical data, return an empty list: [].
2. Output MUST be a pure JSON object containing only the "differential_diagnosis" key.

### SCHEMA EXAMPLE (FOR FORMATTING ONLY) ###
{{
  "differential_diagnosis": [
    {{
      "condition": "Condition Name",
      "reasoning": "Evidence from the notes"
    }}
  ]
}}

### CURRENT SOAP NOTES TO ANALYZE ###
{soap_json_str}
"""

    payload = {
        "model": "llama3.2",
        "prompt": prompt,
        "format": "json",
        "stream": False,
        "options": {
            "temperature": 0.2
        }
    }
    
    response = requests.post(url, json=payload)
    if response.status_code != 200:
        raise Exception(f"Failed to communicate with local Ollama: {response.text}")
        
    data = response.json()
    raw_text = data.get("response", "")
    
    try:
        parsed = json.loads(raw_text)
        # Ensure it returns an array even if the model wraps it differently or returns nothing
        if "differential_diagnosis" in parsed:
            return parsed["differential_diagnosis"]
        return []
    except Exception as e:
        print("Failed to parse JSON from MedLLaMA2:", raw_text)
        return []
