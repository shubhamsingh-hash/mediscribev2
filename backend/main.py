from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import os
import tempfile
import uvicorn
from speech_service import transcribe_audio
from llm_service import generate_clinical_notes, update_clinical_ddx
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SoapUpdateRequest(BaseModel):
    subjective: Optional[str] = ""
    objective: Optional[str] = ""
    assessment: Optional[str] = ""
    plan: Optional[str] = ""

@app.post("/api/process-consultation")
async def process_consultation(audio: UploadFile = File(...)):
    print(f"Received audio blob: {audio.filename}")
    with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as tmp:
        content = await audio.read()
        tmp.write(content)
        tmp_path = tmp.name

    try:
        print("Transcribing audio...")
        transcript = transcribe_audio(tmp_path)
        print(f"Transcript generated: {transcript}")
        
        print("Generating SOAP with medllama2...")
        soap_notes = generate_clinical_notes(transcript)

        return {
            "transcript": transcript,
            "soap": soap_notes
        }
    except Exception as e:
        print(f"Error processing pipeline: {e}")
        return {"error": str(e)}, 500
    finally:
        os.remove(tmp_path)

@app.post("/api/update-ddx")
async def update_ddx(request: SoapUpdateRequest):
    print(f"Received request to update DDx based on partial SOAP.")
    try:
        soap_data = dict(request)
        new_ddx = update_clinical_ddx(soap_data)
        print(f"New DDx generated: {new_ddx}")
        return {
            "differential_diagnosis": new_ddx
        }
    except Exception as e:
        print(f"Error updating DDx: {e}")
        return {"error": str(e)}, 500

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
