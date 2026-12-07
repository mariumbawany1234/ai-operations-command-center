from pprint import pprint

from app.ai.graph.workflow import agent_graph


def main():

    state = {
        "user_query": "Analyze last month's operational performance",
        "intent": "",
        "confidence": 0.0,
        "context": [],
        "metrics": {},
        "agent_messages": [],
        "final_response": "",
    }

    result = agent_graph.invoke(state)

    print("\nFINAL STATE")
    print("=" * 60)

    pprint(result)


if __name__ == "__main__":
    main()