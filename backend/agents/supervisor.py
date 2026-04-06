from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
from agents.state import AgentState
from config import GROQ_API_KEY, MODEL_NAME


SUPERVISOR_SYSTEM_PROMPT = """You are a supervisor agent that routes social media analysis requests to the appropriate specialized agent(s).

Available agents:
1. sentiment - Sentiment analysis (emotions, tone, positivity/negativity)
2. trends - Trend detection (popular topics, hashtags, momentum)
3. fakenews - Fake news detection (credibility, misinformation indicators)
4. opinions - Opinion summarization (viewpoint clustering, consensus)

Based on the analysis type requested, decide which agent(s) to invoke.
Respond with ONLY the agent name(s) as a comma-separated list. No other text."""


def create_supervisor():
    """Creates a supervisor that routes to the correct agent."""

    def route_request(state: AgentState) -> dict:
        """Route the request to the appropriate agent(s)."""
        analysis_type = state.get("analysis_type", "all")

        if analysis_type == "all":
            return {"next_agent": "all"}
        elif analysis_type in ("sentiment", "trends", "fakenews", "opinions"):
            return {"next_agent": analysis_type}
        else:
            return {"next_agent": "all"}

    return route_request
