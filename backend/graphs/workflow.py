from langgraph.graph import StateGraph, END
from agents.state import AgentState
from agents.supervisor import create_supervisor
from agents.sentiment import create_sentiment_agent
from agents.trends import create_trends_agent
from agents.fakenews import create_fakenews_agent
from agents.opinions import create_opinions_agent


def _build_single_agent_graph(agent_fn, result_key: str):
    """Helper to build a graph for a single agent."""
    graph = StateGraph(AgentState)
    graph.add_node("analyze", agent_fn)
    graph.set_entry_point("analyze")
    graph.add_edge("analyze", END)
    return graph.compile()


def _route_after_supervisor(state: AgentState) -> str:
    """Conditional routing after supervisor decides."""
    next_agent = state.get("next_agent", "all")
    if next_agent == "all":
        return "run_all"
    return next_agent


def build_workflow():
    """Build the main LangGraph workflow with supervisor routing."""

    # Create agent functions
    supervisor_fn = create_supervisor()
    sentiment_fn = create_sentiment_agent()
    trends_fn = create_trends_agent()
    fakenews_fn = create_fakenews_agent()
    opinions_fn = create_opinions_agent()

    # Build the main graph
    graph = StateGraph(AgentState)

    # Add nodes
    graph.add_node("supervisor", supervisor_fn)
    graph.add_node("sentiment", sentiment_fn)
    graph.add_node("trends", trends_fn)
    graph.add_node("fakenews", fakenews_fn)
    graph.add_node("opinions", opinions_fn)

    # Run all agents sequentially when "all" is selected
    def run_all_agents(state: AgentState) -> dict:
        """Run all 4 agents and merge results."""
        results = {}

        # Sentiment
        s_result = sentiment_fn(state)
        results["sentiment_result"] = s_result.get("sentiment_result")

        # Trends
        t_result = trends_fn(state)
        results["trends_result"] = t_result.get("trends_result")

        # Fake News
        f_result = fakenews_fn(state)
        results["fakenews_result"] = f_result.get("fakenews_result")

        # Opinions
        o_result = opinions_fn(state)
        results["opinions_result"] = o_result.get("opinions_result")

        results["messages"] = []
        results["error"] = None
        return results

    graph.add_node("run_all", run_all_agents)

    # Set entry point
    graph.set_entry_point("supervisor")

    # Conditional edges from supervisor
    graph.add_conditional_edges(
        "supervisor",
        _route_after_supervisor,
        {
            "sentiment": "sentiment",
            "trends": "trends",
            "fakenews": "fakenews",
            "opinions": "opinions",
            "run_all": "run_all",
        }
    )

    # All agent nodes go to END
    graph.add_edge("sentiment", END)
    graph.add_edge("trends", END)
    graph.add_edge("fakenews", END)
    graph.add_edge("opinions", END)
    graph.add_edge("run_all", END)

    return graph.compile()


# Build individual agent graphs for direct access
def build_sentiment_graph():
    return _build_single_agent_graph(create_sentiment_agent(), "sentiment_result")


def build_trends_graph():
    return _build_single_agent_graph(create_trends_agent(), "trends_result")


def build_fakenews_graph():
    return _build_single_agent_graph(create_fakenews_agent(), "fakenews_result")


def build_opinions_graph():
    return _build_single_agent_graph(create_opinions_agent(), "opinions_result")
