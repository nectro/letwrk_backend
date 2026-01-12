from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
from services.ai_service import AIService
from models import ChatRequest, ChatResponse

load_dotenv()

app = FastAPI(title="Letwrk AI Service", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Environment variables
INTERNAL_SECRET = os.getenv("INTERNAL_SECRET", "letwrk_internal_secret_change_in_production")
AI_SERVICE = AIService()

# Dependency to verify internal secret
def verify_internal_secret(x_internal_secret: str = Header(...)):
    if x_internal_secret != INTERNAL_SECRET:
        raise HTTPException(status_code=401, detail="Invalid internal secret")
    return x_internal_secret

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/v1/ai/chat", response_model=ChatResponse)
async def chat(
    request: ChatRequest,
    _: str = Depends(verify_internal_secret)
):
    try:
        result = await AI_SERVICE.process_chat(request)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
