from langgraph.graph import END, START, StateGraph

from app.ai.agents.supervisor import SupervisorAgent
from app.ai.graph.nodes.intent_router import intent_router
from app.ai.graph.state import AgentState

supervisor = SupervisorAgent()


def supervisor_node(state: AgentState) -> AgentState:
    """
    LangGraph node that delegates work
    to the Supervisor Agent.
    """
    return supervisor.run(state)


def build_graph():
    workflow = StateGraph(AgentState)

    workflow.add_node(
        "intent_router",
        intent_router,
    )

    workflow.add_node(
        "supervisor",
        supervisor_node,
    )

    workflow.add_edge(
        START,
        "intent_router",
    )

    workflow.add_edge(
        "intent_router",
        "supervisor",
    )

    workflow.add_edge(
        "supervisor",
        END,
    )

    return workflow.compile()


agent_graph = build_graph()