from app.ai.agents.analytics import AnalyticsAgent
from app.ai.agents.knowledge import KnowledgeAgent
from app.ai.graph.state import AgentState


class SupervisorAgent:

    def __init__(self):

        self.analytics = AnalyticsAgent()
        self.knowledge = KnowledgeAgent()

    def run(self, state: AgentState) -> AgentState:

        intent = state["intent"]

        if intent == "analytics":
            return self.analytics.run(state)

        if intent == "knowledge":
            return self.knowledge.run(state)

        state["agent_messages"].append(
            "Supervisor handled general request."
        )

        return state