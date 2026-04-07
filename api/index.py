from fastapi import FastAPI, File, UploadFile, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import os

from api.engine.fsm import ThreatFSM
from api.engine.risk_calc import RiskCalculator
from api.services.alerter import AlerterService

app = FastAPI(title="Women Safety Threat Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

fsm = ThreatFSM()
risk_calc = RiskCalculator()
alerter = AlerterService()

# Attempt to load ML model
model_path = os.path.join(os.path.dirname(__file__), 'models', 'simple_model.pkl')
try:
    with open(model_path, 'rb') as f:
        audio_model = pickle.load(f)
except Exception:
    audio_model = None

class RiskInput(BaseModel):
    location_risk: float  # 0-255
    time_risk: float      # 0-255
    motion_risk: float    # 0-255
    audio_risk: float     # 0-255

@app.get("/api/status")
def read_root():
    return {"status": "Threat Detection Backend is live"}

@app.post("/api/analyze-risk")
def analyze_risk(data: RiskInput, background_tasks: BackgroundTasks):
    avg_risk = risk_calc.add_and_get_moving_average(
        data.location_risk,
        data.time_risk,
        data.motion_risk,
        data.audio_risk
    )
    
    current_state = fsm.transition(avg_risk)
    
    if current_state.value in ["HIGH", "CRITICAL"]:
        background_tasks.add_task(
            alerter.trigger_alerts,
            f"Alert Level {current_state.value}! Immediate attention required. Risk Score: {avg_risk:.2f}",
            current_state.value
        )
        
    return {
        "moving_average_risk": round(avg_risk, 2),
        "threat_level": current_state.value
    }

@app.post("/api/audio-detect")
async def audio_detect(file: UploadFile = File(...)):
    # Fallback to returning a randomized risk for pure mock usage
    import random
    
    if audio_model:
        dummy_features = [15.5, 20.0, 25.5] 
        risk_score = audio_model.predict_risk(dummy_features)
    else:
        # Generate some mock numbers based on simulated "loudness"
        risk_score = float(random.randint(0, 255))
        
    return {"audio_risk": risk_score}

@app.post("/api/trigger-alert")
def trigger_alert(background_tasks: BackgroundTasks):
    background_tasks.add_task(
        alerter.trigger_alerts,
        "MANUAL SOS TRIGGERED!",
        "CRITICAL"
    )
    return {"status": "Alert triggered manually.", "threat_level": "CRITICAL"}
