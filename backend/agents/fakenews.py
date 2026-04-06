import json
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
from agents.state import AgentState
from config import GROQ_API_KEY, MODEL_NAME, TEMPERATURE, MAX_TOKENS


FAKENEWS_SYSTEM_PROMPT = """You are an expert misinformation detection agent. You analyze content for indicators of fake news, misinformation, and unreliable information.

Analyze the given text and return a JSON object with EXACTLY this structure:
{
  "credibility_score": 0 to 100,
  "verdict": "likely_real" | "uncertain" | "likely_fake",
  "red_flags": [
    {
      "flag": "name of the red flag",
      "severity": "low" | "medium" | "high",
      "explanation": "why this is a concern"
    }
  ],
  "supporting_indicators": ["list of factors supporting credibility"],
  "reasoning": "Detailed explanation of the assessment",
  "recommendation": "What the reader should do (verify, trust cautiously, disregard, etc.)"
}

Rules:
- Score 0-30: likely_fake, 31-60: uncertain, 61-100: likely_real
- Check for: sensational language, missing sources, logical fallacies, emotional manipulation, conspiracy patterns, unverified claims, biased framing
- Also identify positive indicators: cited sources, balanced perspective, factual language, verifiable claims
- Identify 3-6 red flags if present
- Be balanced and fair — don't assume content is fake without evidence
- Return ONLY valid JSON, no markdown formatting, no code blocks"""


def create_fakenews_agent():
    llm = ChatGroq(
        api_key=GROQ_API_KEY,
        model=MODEL_NAME,
        temperature=0.2,  # Lower temperature for more consistent fact-checking
        max_tokens=MAX_TOKENS,
    )

    def detect_fakenews(state: AgentState) -> dict:
        """Fake news detection node function."""
        try:
            messages = [
                SystemMessage(content=FAKENEWS_SYSTEM_PROMPT),
                HumanMessage(content=f"Evaluate the following content for potential misinformation or fake news:\n\n{state['input_text']}")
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
                "fakenews_result": result,
                "messages": [response],
                "error": None
            }
        except json.JSONDecodeError as e:
            return {
                "fakenews_result": {
                    "credibility_score": 0,
                    "verdict": "uncertain",
                    "red_flags": [],
                    "supporting_indicators": [],
                    "reasoning": f"Failed to parse LLM response: {str(e)}",
                    "recommendation": "Unable to assess"
                },
                "messages": [],
                "error": f"JSON parse error: {str(e)}"
            }
        except Exception as e:
            return {
                "fakenews_result": None,
                "messages": [],
                "error": f"Fake news detection error: {str(e)}"
            }

    return detect_fakenews
