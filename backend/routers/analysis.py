from fastapi import APIRouter, HTTPException
from models.schemas import (
    AnalysisRequest,
    AnalysisResponse,
    AnalysisType,
    SentimentResult,
    TrendResult,
    FakeNewsResult,
    OpinionResult,
)
from graphs.workflow import build_workflow

router = APIRouter(prefix="/api/analyze", tags=["analysis"])

# Build the workflow graph once at module level
workflow = build_workflow()


def _create_initial_state(text: str, analysis_type: str) -> dict:
    """Create initial state for the LangGraph workflow."""
    return {
        "input_text": text,
        "analysis_type": analysis_type,
        "messages": [],
        "sentiment_result": None,
        "trends_result": None,
        "fakenews_result": None,
        "opinions_result": None,
        "next_agent": "",
        "error": None,
    }


@router.post("/sentiment", response_model=AnalysisResponse)
async def analyze_sentiment(request: AnalysisRequest):
    """Run sentiment analysis on the provided text."""
    try:
        state = _create_initial_state(request.text, "sentiment")
        result = workflow.invoke(state)

        return AnalysisResponse(
            success=True,
            analysis_type="sentiment",
            sentiment=result.get("sentiment_result"),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/trends", response_model=AnalysisResponse)
async def analyze_trends(request: AnalysisRequest):
    """Run trend detection on the provided text."""
    try:
        state = _create_initial_state(request.text, "trends")
        result = workflow.invoke(state)

        return AnalysisResponse(
            success=True,
            analysis_type="trends",
            trends=result.get("trends_result"),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/fakenews", response_model=AnalysisResponse)
async def analyze_fakenews(request: AnalysisRequest):
    """Run fake news detection on the provided text."""
    try:
        state = _create_initial_state(request.text, "fakenews")
        result = workflow.invoke(state)

        return AnalysisResponse(
            success=True,
            analysis_type="fakenews",
            fakenews=result.get("fakenews_result"),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/opinions", response_model=AnalysisResponse)
async def analyze_opinions(request: AnalysisRequest):
    """Run opinion summarization on the provided text."""
    try:
        state = _create_initial_state(request.text, "opinions")
        result = workflow.invoke(state)

        return AnalysisResponse(
            success=True,
            analysis_type="opinions",
            opinions=result.get("opinions_result"),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/all", response_model=AnalysisResponse)
async def analyze_all(request: AnalysisRequest):
    """Run all analysis agents on the provided text."""
    try:
        state = _create_initial_state(request.text, "all")
        result = workflow.invoke(state)

        return AnalysisResponse(
            success=True,
            analysis_type="all",
            sentiment=result.get("sentiment_result"),
            trends=result.get("trends_result"),
            fakenews=result.get("fakenews_result"),
            opinions=result.get("opinions_result"),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
