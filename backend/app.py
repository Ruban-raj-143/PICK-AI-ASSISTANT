import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables from backend/.env
load_dotenv()

from agent.state import AssistRequest, AssistResponse
from agent.decision import process_agent_assist

app = FastAPI(
    title="PickAssist AI Backend API",
    description="Evidence-Grounded LLM Agent API for Pick Centre Operations",
    version="1.0.0"
)

# Enable CORS for frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "PickAssist AI Backend",
        "provider": os.getenv("LLM_PROVIDER", "Mock"),
        "model": os.getenv("LLM_MODEL", "Mock-Demo")
    }

@app.post("/api/agent/assist", response_model=AssistResponse)
def agent_assist(request: AssistRequest):
    try:
        response = process_agent_assist(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Agent reasoning error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    uvicorn.run("app:app", host=host, port=port, reload=True)
