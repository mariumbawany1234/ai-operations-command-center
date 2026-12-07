from app.ai.graph.state import AgentState


class KnowledgeAgent:
    """
    Placeholder for future RAG retrieval.
    """

    def run(self, state: AgentState) -> AgentState:

        state["context"] = [
            "Knowledge retrieval will be powered by ChromaDB."
        ]

        state["agent_messages"].append(
            "Knowledge Agent completed."
        )

        return state