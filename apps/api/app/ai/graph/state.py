from typing import Any, TypedDict


class AgentState(TypedDict):
    """
    Shared state passed between LangGraph agents.
    """

    user_query: str

    # Classification
    intent: str
    confidence: float

    # Retrieved information
    context: list[str]

    # Analytics output
    metrics: dict[str, Any]

    # Agent responses
    agent_messages: list[str]

    # Final response
    final_response: str