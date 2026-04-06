import json
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
from agents.state import AgentState
from config import GROQ_API_KEY, MODEL_NAME, TEMPERATURE, MAX_TOKENS


OPINIONS_SYSTEM_PROMPT = """You are an expert opinion analysis and summarization agent. You analyze public discussions and social media content to extract, categorize, and summarize diverse opinions.

Analyze the given text and return a JSON object with EXACTLY this structure:
{
  "opinion_clusters": [
    {
      "stance": "for" | "against" | "neutral",
      "percentage": 0 to 100,
      "key_arguments": ["main arguments in this cluster"],
      "representative_quotes": ["notable quotes or paraphrases"]
    }
  ],
  "consensus_points": ["points most people agree on"],
  "controversies": ["points of major disagreement"],
  "overall_sentiment": "mostly_positive" | "mostly_negative" | "divided" | "neutral",
  "summary": "A comprehensive 3-4 sentence summary of the opinion landscape"
}

Rules:
- Identify 2-4 opinion clusters with percentages summing to ~100%
- Extract 2-3 key arguments per cluster
- Include 1-2 representative quotes per cluster (paraphrased if needed)
- Identify 2-4 consensus points and controversies
- Be objective — represent all viewpoints fairly
- Return ONLY valid JSON, no markdown formatting, no code blocks"""


def create_opinions_agent():
    llm = ChatGroq(
        api_key=GROQ_API_KEY,
        model=MODEL_NAME,
        temperature=TEMPERATURE,
        max_tokens=MAX_TOKENS,
    )

    def summarize_opinions(state: AgentState) -> dict:
        """Opinion summarization node function."""
        try:
            messages = [
                SystemMessage(content=OPINIONS_SYSTEM_PROMPT),
                HumanMessage(content=f"Analyze and summarize the opinions in the following social media discussion:\n\n{state['input_text']}")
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
                "opinions_result": result,
                "messages": [response],
                "error": None
            }
        except json.JSONDecodeError as e:
            return {
                "opinions_result": {
                    "opinion_clusters": [],
                    "consensus_points": [],
                    "controversies": [],
                    "overall_sentiment": "unknown",
                    "summary": f"Failed to parse LLM response: {str(e)}"
                },
                "messages": [],
                "error": f"JSON parse error: {str(e)}"
            }
        except Exception as e:
            return {
                "opinions_result": None,
                "messages": [],
                "error": f"Opinion summarization error: {str(e)}"
            }

    return summarize_opinions
