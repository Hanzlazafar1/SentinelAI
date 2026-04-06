from pydantic import BaseModel, Field
from typing import Optional
from enum import Enum


class AnalysisType(str, Enum):
    SENTIMENT = "sentiment"
    TRENDS = "trends"
    FAKENEWS = "fakenews"
    OPINIONS = "opinions"
    ALL = "all"


# ─── Request Models ───────────────────────────────────────────────
class AnalysisRequest(BaseModel):
    text: str = Field(..., min_length=10, description="Text content to analyze")
    analysis_type: AnalysisType = Field(default=AnalysisType.ALL)


# ─── Sentiment Models ─────────────────────────────────────────────
class EmotionScore(BaseModel):
    emotion: str
    score: float = Field(ge=0, le=1)


class SentenceAnalysis(BaseModel):
    sentence: str
    sentiment: str
    confidence: float = Field(ge=0, le=1)


class SentimentResult(BaseModel):
    overall_sentiment: str = Field(description="positive, negative, or neutral")
    confidence: float = Field(ge=0, le=1)
    emotions: list[EmotionScore] = []
    sentence_breakdown: list[SentenceAnalysis] = []
    key_drivers: list[str] = []
    summary: str = ""


# ─── Trend Models ─────────────────────────────────────────────────
class TrendItem(BaseModel):
    topic: str
    relevance_score: float = Field(ge=0, le=1)
    momentum: str = Field(description="rising, stable, or declining")
    mention_count: int = 0


class TopicCluster(BaseModel):
    cluster_name: str
    topics: list[str] = []


class TrendResult(BaseModel):
    trending_topics: list[TrendItem] = []
    emerging_trends: list[str] = []
    declining_trends: list[str] = []
    topic_clusters: list[TopicCluster] = []
    summary: str = ""


# ─── Fake News Models ─────────────────────────────────────────────
class RedFlag(BaseModel):
    flag: str
    severity: str = Field(description="low, medium, or high")
    explanation: str = ""


class FakeNewsResult(BaseModel):
    credibility_score: int = Field(ge=0, le=100)
    verdict: str = Field(description="likely_real, uncertain, or likely_fake")
    red_flags: list[RedFlag] = []
    supporting_indicators: list[str] = []
    reasoning: str = ""
    recommendation: str = ""


# ─── Opinion Models ───────────────────────────────────────────────
class OpinionCluster(BaseModel):
    stance: str = Field(description="for, against, or neutral")
    percentage: float = Field(ge=0, le=100)
    key_arguments: list[str] = []
    representative_quotes: list[str] = []


class OpinionResult(BaseModel):
    opinion_clusters: list[OpinionCluster] = []
    consensus_points: list[str] = []
    controversies: list[str] = []
    overall_sentiment: str = ""
    summary: str = ""


# ─── Combined Response ────────────────────────────────────────────
class AnalysisResponse(BaseModel):
    success: bool = True
    analysis_type: str
    sentiment: Optional[SentimentResult] = None
    trends: Optional[TrendResult] = None
    fakenews: Optional[FakeNewsResult] = None
    opinions: Optional[OpinionResult] = None
    error: Optional[str] = None
