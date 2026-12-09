from datetime import datetime


execution_state = {
    "execution_id": "EXEC-001",

    "status": "idle",

    "started_at": None,

    "agents": [

        {
            "id": "1",
            "name": "Planner Agent",
            "icon": "🧠",
            "status": "idle",
            "latency": "-",
            "tokens": 0,
            "action": "Waiting"
        },

        {
            "id": "2",
            "name": "Research Agent",
            "icon": "🔎",
            "status": "idle",
            "latency": "-",
            "tokens": 0,
            "action": "Waiting"
        },

        {
            "id": "3",
            "name": "RAG Agent",
            "icon": "📚",
            "status": "idle",
            "latency": "-",
            "tokens": 0,
            "action": "Waiting"
        },

        {
            "id": "4",
            "name": "Analytics Agent",
            "icon": "📊",
            "status": "idle",
            "latency": "-",
            "tokens": 0,
            "action": "Waiting"
        },

        {
            "id": "5",
            "name": "Decision Agent",
            "icon": "⚖️",
            "status": "idle",
            "latency": "-",
            "tokens": 0,
            "action": "Waiting"
        },

        {
            "id": "6",
            "name": "Report Generator",
            "icon": "📄",
            "status": "idle",
            "latency": "-",
            "tokens": 0,
            "action": "Waiting"
        }

    ]
}


def reset_execution():

    execution_state["status"] = "idle"
    execution_state["started_at"] = None

    for agent in execution_state["agents"]:
        agent["status"] = "idle"
        agent["latency"] = "-"
        agent["tokens"] = 0
        agent["action"] = "Waiting"



def update_agent(
    agent_id,
    status,
    latency,
    tokens,
    action
):

    for agent in execution_state["agents"]:

        if agent["id"] == agent_id:

            agent["status"] = status
            agent["latency"] = latency
            agent["tokens"] = tokens
            agent["action"] = action