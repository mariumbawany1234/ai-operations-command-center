import time

from execution_state import (
    execution_state,
    update_agent,
    reset_execution
)


def run_execution():

    reset_execution()

    execution_state["status"] = "running"

    execution_state["started_at"] = time.time()


    workflow = [

        {
            "id": "1",
            "latency": "420ms",
            "tokens": 1240,
            "action": "Created execution plan"
        },

        {
            "id": "2",
            "latency": "860ms",
            "tokens": 3420,
            "action": "Collected market intelligence"
        },

        {
            "id": "3",
            "latency": "760ms",
            "tokens": 2140,
            "action": "Retrieved knowledge context"
        },

        {
            "id": "4",
            "latency": "920ms",
            "tokens": 2980,
            "action": "Analyzed business metrics"
        },

        {
            "id": "5",
            "latency": "640ms",
            "tokens": 1860,
            "action": "Generated strategic decisions"
        },

        {
            "id": "6",
            "latency": "1.2s",
            "tokens": 4100,
            "action": "Created executive report"
        }

    ]


    for agent in workflow:


        update_agent(
            agent["id"],
            "running",
            agent["latency"],
            agent["tokens"],
            agent["action"]
        )


        time.sleep(2)


        update_agent(
            agent["id"],
            "completed",
            agent["latency"],
            agent["tokens"],
            agent["action"]
        )


    execution_state["status"] = "completed"


    return execution_state