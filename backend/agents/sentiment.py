import json
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
from agents.state import AgentState
from config import GROQ_API_KEY, MODEL_NAME, TEMPERATURE, MAX_TOKENS


SENTIMENT_SYSTEM_PROMPT = """You are an expert sentiment analysis agent specializing in social media content analysis.

Analyze the given text and return a JSON object with EXACTLY this structure:
{
  "overall_sentiment": "positive" | "negative" | "neutral" | "mixed",
  "confidence": 0.0 to 1.0,
  "emotions": [
    {"emotion": "joy|anger|fear|sadness|surprise|disgust|trust|anticipation", "score": 0.0 to 1.0}
  ],
  "sentence_breakdown": [
    {"sentence": "...", "sentiment": "positive|negative|neutral", "confidence": 0.0 to 1.0}
  ],
  "key_drivers": ["list of key phrases driving the sentiment"],
  "summary": "A concise 2-3 sentence summary of the sentiment analysis"
}

Rules:
- Include the TOP 4 emotions detected, sorted by score descending
- Break down up to 5 most important sentences
- Identify 3-5 key drivers
- Be precise with confidence scores
- Return ONLY valid JSON, no markdown formatting, no code blocks"""


def create_sentiment_agent():
    llm = ChatGroq(
        api_key=GROQ_API_KEY,
        model=MODEL_NAME,
        temperature=TEMPERATURE,
        max_tokens=MAX_TOKENS,
    )

    def analyze_sentiment(state: AgentState) -> dict:
        """Sentiment analysis node function."""
        try:
            messages = [
                SystemMessage(content=SENTIMENT_SYSTEM_PROMPT),
                HumanMessage(content=f"Analyze the sentiment of the following social media content:\n\n{state['input_text']}")
            ]

            response = llm.invoke(messages)
            content = response.content.strip()

            # Clean potential markdown code blocks
            if content.startswith("```"):
                content = content.split("\n", 1)[1]
                if content.endswith("```"):
                    content = content[:-3]
                content = content.strip()

            result = json.loads(content)

            return {
                "sentiment_result": result,
                "messages": [response],
                "error": None
            }
        except json.JSONDecodeError as e:
            return {
                "sentiment_result": {
                    "overall_sentiment": "unknown",
                    "confidence": 0,
                    "emotions": [],
                    "sentence_breakdown": [],
                    "key_drivers": [],
                    "summary": f"Failed to parse LLM response: {str(e)}"
                },
                "messages": [],
                "error": f"JSON parse error: {str(e)}"
            }
        except Exception as e:
            return {
                "sentiment_result": None,
                "messages": [],
                "error": f"Sentiment analysis error: {str(e)}"
            }

    return analyze_sentiment
