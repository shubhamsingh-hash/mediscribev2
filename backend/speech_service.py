from faster_whisper import WhisperModel

print("Loading faster-whisper model (small) into memory...")
# Reverted to 'small' for ultra-fast <3s processing times on standard CPU.
model = WhisperModel("small", device="cpu", compute_type="int8")
print("Great! Whisper small loaded successfully!")

def transcribe_audio(audio_path: str):
    # Prime the AI with common English/Indian medical vocabulary
    medical_prompt = "Patient presents with symptoms. Medical terminology: dyspnea, tachycardia, hemoptysis, auscultation, spirometry, erythema, edema, diagnosis, paracetamol, hypertension."
    
    # task="translate" forces English formatting, initial_prompt boosts jargon recognition
    segments, info = model.transcribe(
        audio_path, 
        beam_size=5, 
        task="translate",
        initial_prompt=medical_prompt
    )
    
    transcript = ""
    for segment in segments:
        transcript += segment.text + " "
        
    return transcript.strip()
