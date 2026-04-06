from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.health import router as health_router
from routers.analysis import router as analysis_router

app = FastAPI(
    title="SentinelAI",
    description="Multi-Agent Social Media Intelligence Platform powered by LangGraph & Groq",
    version="1.0.0",
)

# CORS — allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(health_router)
app.include_router(analysis_router)


@app.get("/")
async def root():
    return {
        "name": "SentinelAI",
        "version": "1.0.0",
        "description": "Multi-Agent Social Media Intelligence Platform",
        "agents": [
            "sentiment — Sentiment & emotion analysis",
            "trends — Trend detection & topic identification",
            "fakenews — Misinformation & credibility assessment",
            "opinions — Opinion summarization & consensus mapping",
        ],
        "docs": "/docs",
    }
