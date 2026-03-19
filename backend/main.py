from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from config import settings
from pydantic import BaseModel
import random
import asyncio

app = FastAPI(title=settings.PROJECT_NAME)

# Set all CORS enabled origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class TextDetectionRequest(BaseModel):
    text: str

class ImageDetectionRequest(BaseModel):
    # Depending on implementation, you might accept base64 or a URL here.
    # For robust image uploads, consider File/UploadFile from fastapi
    image_base64: str

# Endpoints
@app.get("/api/health")
async def health_check():
    """Basic health check endpoint to verify backend status."""
    return {"status": "healthy", "service": settings.PROJECT_NAME}

@app.post("/api/auth/login")
async def login_stub():
    """Stub endpoint for authentication."""
    return {"message": "Authenticated successfully (stub)", "token": "stub_token_123xyz"}

@app.post("/api/detect/text")
async def detect_text(request: TextDetectionRequest):
    """
    Analyzes text for AI generation markers.
    Currently returns simulated response matching frontend expectations.
    """
    if len(request.text.strip()) < 10:
        raise HTTPException(status_code=400, detail="Text too short for analysis")
    
    # Simulate processing delay
    await asyncio.sleep(1.5)
    
    # Simulate realistic-looking results (in a real app, this would route to ML models)
    ai_prob = random.randint(40, 99)
    return {
        "aiPercentage": ai_prob,
        "humanPercentage": 100 - ai_prob,
        "confidence": round(random.uniform(90.0, 99.8), 1),
        "perplexity": round(random.uniform(8.0, 25.0), 1),
        "verdict": "AI-Generated" if ai_prob > 50 else "Human-Written"
    }

@app.post("/api/detect/image")
async def detect_image(request: ImageDetectionRequest):
    """
    Analyzes an image for AI generation markers.
    Currently returns simulated response.
    """
    # Simulate processing delay
    await asyncio.sleep(2.0)
    
    ai_prob = random.randint(60, 99)
    return {
        "overallAIProbability": ai_prob,
        "textureAnomalies": "High" if ai_prob > 80 else "Medium",
        "lightingInconsistencies": "High" if ai_prob > 90 else "Medium",
        "verdict": "Generative AI" if ai_prob > 70 else "Authentic Image"
    }
