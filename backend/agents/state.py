from typing import TypedDict, Annotated, Any
from langgraph.graph.message import add_messages


class AgentState(TypedDict):
    """Shared state schema for all agents in the LangGraph workflow."""
    # The raw input text to analyze
    input_text: str
    # The type of analysis requested
    analysis_type: str
    # Message history for LLM interactions
    messages: Annotated[list, add_messages]
    # Results from each agent
    sentiment_result: dict | None
    trends_result: dict | None
    fakenews_result: dict | None
    opinions_result: dict | None
    # Supervisor decisions
    next_agent: str
    # Error tracking
    error: str | None
