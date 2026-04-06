import json
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
from agents.state import AgentState
from config import GROQ_API_KEY, MODEL_NAME, TEMPERATURE, MAX_TOKENS


TRENDS_SYSTEM_PROMPT = """You are an expert trend detection agent specializing in identifying popular topics and emerging trends from social media and online content.

Analyze the given text and return a JSON object with EXACTLY this structure:
{
  "trending_topics": [
    {
      "topic": "topic name or hashtag",
      "relevance_score": 0.0 to 1.0,
      "momentum": "rising" | "stable" | "declining",
      "mention_count": estimated_number
    }
  ],
  "emerging_trends": ["list of newly emerging topics"],
  "declining_trends": ["list of topics losing traction"],
  "topic_clusters": [
    {
      "cluster_name": "cluster theme",
      "topics": ["related topic 1", "related topic 2"]
    }
  ],
  "summary": "A concise 2-3 sentence summary of the trend landscape"
}

Rules:
- Identify 5-8 trending topics, sorted by relevance_score descending
- Group related topics into 2-4 clusters
- Distinguish between emerging (new, gaining traction) and declining trends
- Estimate mention counts based on emphasis and frequency in text
- Return ONLY valid JSON, no markdown formatting, no code blocks"""


def create_trends_agent():
    llm = ChatGroq(
        api_key=GROQ_API_KEY,
        model=MODEL_NAME,
        temperature=TEMPERATURE,
        max_tokens=MAX_TOKENS,
    )

    def detect_trends(state: AgentState) -> dict:
        """Trend detection node function."""
        try:
            messages = [
                SystemMessage(content=TRENDS_SYSTEM_PROMPT),
                HumanMessage(content=f"Identify trends and popular topics from the following social media content:\n\n{state['input_text']}")
            ]

            response = llm.invoke(messages)
            content = response.content.strip()

            if content.startswith("```"):
                content = content.split("\n", 1)[1]
                if content.endswith("```"):
                    content = content[:-3]
                content = content.strip()

            result = json.loads(content)

            return {
                "trends_result": result,
                "messages": [response],
                "error": None
            }
        except json.JSONDecodeError as e:
            return {
                "trends_result": {
                    "trending_topics": [],
                    "emerging_trends": [],
                    "declining_trends": [],
                    "topic_clusters": [],
                    "summary": f"Failed to parse LLM response: {str(e)}"
                },
                "messages": [],
                "error": f"JSON parse error: {str(e)}"
            }
        except Exception as e:
            return {
                "trends_result": None,
                "messages": [],
                "error": f"Trend detection error: {str(e)}"
            }

    return detect_trends
