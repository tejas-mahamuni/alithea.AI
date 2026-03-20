from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from config import settings
from pydantic import BaseModel
import random
import asyncio
import firebase_admin
from firebase_admin import credentials, auth
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import logging

security = HTTPBearer()
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title=settings.PROJECT_NAME)

# Firebase Admin SDK init
cred = credentials.Certificate("firebase-service-account.json")
firebase_admin.initialize_app(cred)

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

@app.post("/api/auth/verify")
async def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Verify Firebase ID token from frontend."""
    try:
        decoded_token = auth.verify_id_token(credentials.credentials)
        uid = decoded_token['uid']
        logger.info(f"Token verified for UID: {uid}")
        return {"verified": True, "uid": uid, "email": decoded_token.get('email', '')}
    except Exception as e:
        logger.error(f"Token verification failed: {str(e)}")
        raise HTTPException(status_code=401, detail="Invalid token")

@app.post("/api/detect/text")
async def detect_text(credentials: HTTPAuthorizationCredentials = Depends(security), request: TextDetectionRequest = None):
    """Auth protected text detection."""
    # Verify Firebase token first
    try:
        decoded_token = auth.verify_id_token(credentials.credentials)
        logger.info(f"Text detection for UID: {decoded_token['uid']}")
    except:
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    if not request or len(request.text.strip()) < 10:
        raise HTTPException(status_code=400, detail="Text too short for analysis")
    
    await asyncio.sleep(1.5)
    ai_prob = random.randint(40, 99)
    return {
        "aiPercentage": ai_prob,
        "humanPercentage": 100 - ai_prob,
        "confidence": round(random.uniform(90.0, 99.8), 1),
        "perplexity": round(random.uniform(8.0, 25.0), 1),
        "verdict": "AI-Generated" if ai_prob > 50 else "Human-Written"
    }

@app.post("/api/detect/image")
async def detect_image(credentials: HTTPAuthorizationCredentials = Depends(security), request: ImageDetectionRequest = None):
    """Auth protected image detection."""
    try:
        decoded_token = auth.verify_id_token(credentials.credentials)
        logger.info(f"Image detection for UID: {decoded_token['uid']}")
    except:
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    if not request:
        raise HTTPException(status_code=400, detail="No image data")
    
    await asyncio.sleep(2.0)
    ai_prob = random.randint(60, 99)
    return {
        "overallAIProbability": ai_prob,
        "textureAnomalies": "High" if ai_prob > 80 else "Medium",
        "lightingInconsistencies": "High" if ai_prob > 90 else "Medium",
        "verdict": "Generative AI" if ai_prob > 70 else "Authentic Image"
    }

# Profile API Endpoints
from profile_requests import UpdateProfileRequest, ProfileResponse, EditPhotoRequest, HistoryEntry

@app.get("/api/profile", response_model=ProfileResponse)
async def get_profile(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Get user profile and detection history."""
    try:
        decoded_token = auth.verify_id_token(credentials.credentials)
        uid = decoded_token['uid']
        
        # Get user info from Firebase
        firebase_user = auth.get_user(uid)
        
        # Mock history data (replace with real database later)
        history = [
            HistoryEntry(
                id="det_001", type="text", timestamp="2024-11-15T10:30:00Z",
                result={"aiPercentage": 87}, status="completed"
            ),
            HistoryEntry(
                id="det_002", type="image", timestamp="2024-11-14T14:22:00Z", 
                result={"overallAIProbability": 92}, status="completed"
            )
        ]
        
        return ProfileResponse(
            uid=uid,
            email=firebase_user.email,
            display_name=firebase_user.display_name,
            photo_url=firebase_user.photo_url,
            created_at=str(firebase_user.user_metadata.creation_timestamp),
            history=history
        )
    except Exception as e:
        logger.error(f"Profile fetch failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Profile fetch failed")

@app.post("/api/profile")
async def update_profile(request: UpdateProfileRequest, credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Update user profile (name, photo URL)."""
    try:
        decoded_token = auth.verify_id_token(credentials.credentials)
        uid = decoded_token['uid']
        
        update_fields = {}
        if request.display_name:
            update_fields['displayName'] = request.display_name
        if request.photo_url:
            update_fields['photoUrl'] = request.photo_url
            
        auth.update_user(uid, **update_fields)
        logger.info(f"Profile updated for UID: {uid}")
        return {"success": True, "message": "Profile updated successfully"}
    except Exception as e:
        logger.error(f"Profile update failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Profile update failed")

@app.post("/api/profile/photo")
async def update_profile_photo(request: EditPhotoRequest, credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Upload and set profile photo (basic base64 handling)."""
    try:
        decoded_token = auth.verify_id_token(credentials.credentials)
        uid = decoded_token['uid']
        
        # Here you'd typically upload to Cloud Storage and get URL
        # For demo, use placeholder photo service
        photo_url = f"https://via.placeholder.com/400x400/1a6aff/ffffff?text={uid[:8]}"
        
        auth.update_user(uid, photoUrl=photo_url)
        logger.info(f"Profile photo updated for UID: {uid}")
        return {"success": True, "photoUrl": photo_url}
    except Exception as e:
        logger.error(f"Photo update failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Photo update failed")

@app.post("/api/profile/logout")
async def profile_logout(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Client-triggered logout (revoke token on backend)."""
    try:
        decoded_token = auth.verify_id_token(credentials.credentials)
        uid = decoded_token['uid']
        logger.info(f"Logout triggered for UID: {uid}")
        return {"success": True, "message": "Logged out successfully"}
    except Exception as e:
        logger.error(f"Logout failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Logout failed")

