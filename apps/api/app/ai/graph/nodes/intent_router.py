import json

from app.ai.graph.state import AgentState
from app.ai.llm.groq import get_groq_client


SYSTEM_PROMPT = """
You are the Intent Router Agent inside an AI Operations Command Center.

Your job:
Classify the user's request into exactly one category.

Categories:
- analytics
- knowledge
- workflow
- reporting
- general

Return ONLY valid JSON.

Format:

{
    "intent": "category",
    "confidence": 0.0
}
"""


def intent_router(state: AgentState) -> AgentState:
    """
    Classifies incoming user requests.
    """

    llm = get_groq_client()

    response = llm.invoke(
        [
            ("system", SYSTEM_PROMPT),
            ("human", state["user_query"]),
        ]
    )

    result = json.loads(response.content)

    state["intent"] = result["intent"]
    state["confidence"] = result["confidence"]

    state["agent_messages"].append(
        f"Intent detected: {state['intent']}"
    )

    return state