import time

STEP_DURATION_SECONDS = 2.0

WORKFLOW_STEPS = (
    {
        "id": "1",
        "name": "Planner Agent",
        "icon": "🧠",
        "latency": "420ms",
        "tokens": 1240,
        "action": "Created execution plan",
    },
    {
        "id": "2",
        "name": "Research Agent",
        "icon": "🔎",
        "latency": "860ms",
        "tokens": 3420,
        "action": "Collected market intelligence",
    },
    {
        "id": "3",
        "name": "RAG Agent",
        "icon": "📚",
        "latency": "760ms",
        "tokens": 2140,
        "action": "Retrieved knowledge context",
    },
    {
        "id": "4",
        "name": "Analytics Agent",
        "icon": "📊",
        "latency": "920ms",
        "tokens": 2980,
        "action": "Analyzed business metrics",
    },
    {
        "id": "5",
        "name": "Decision Agent",
        "icon": "⚖️",
        "latency": "640ms",
        "tokens": 1860,
        "action": "Generated strategic decisions",
    },
    {
        "id": "6",
        "name": "Report Generator",
        "icon": "📄",
        "latency": "1.2s",
        "tokens": 4100,
        "action": "Created executive report",
    },
)

# Fallback for local single-process callers that omit started_at / cookies.
_last_started_at: float | None = None


def start_execution_state(now: float | None = None) -> dict:
    """Record a new execution start timestamp and return initial status."""
    global _last_started_at
    _last_started_at = now if now is not None else time.time()
    return build_execution_status(_last_started_at, now=_last_started_at)


def build_execution_status(
    started_at: float | None = None,
    now: float | None = None,
) -> dict:
    """Compute agent pipeline status deterministically from started_at."""
    effective_started_at = started_at if started_at is not None else _last_started_at

    if effective_started_at is None:
        return {
            "execution_id": "EXEC-001",
            "status": "idle",
            "started_at": None,
            "agents": [
                {
                    "id": step["id"],
                    "name": step["name"],
                    "icon": step["icon"],
                    "status": "idle",
                    "latency": "-",
                    "tokens": 0,
                    "action": "Waiting",
                }
                for step in WORKFLOW_STEPS
            ],
        }

    current_time = now if now is not None else time.time()
    elapsed = max(0.0, current_time - effective_started_at)
    agents = []

    for index, step in enumerate(WORKFLOW_STEPS):
        step_start = index * STEP_DURATION_SECONDS
        step_end = (index + 1) * STEP_DURATION_SECONDS

        if elapsed >= step_end:
            agent_status = "completed"
        elif elapsed >= step_start:
            agent_status = "running"
        else:
            agent_status = "idle"

        is_active_or_done = agent_status != "idle"
        agents.append(
            {
                "id": step["id"],
                "name": step["name"],
                "icon": step["icon"],
                "status": agent_status,
                "latency": step["latency"] if is_active_or_done else "-",
                "tokens": step["tokens"] if is_active_or_done else 0,
                "action": step["action"] if is_active_or_done else "Waiting",
            }
        )

    total_duration = len(WORKFLOW_STEPS) * STEP_DURATION_SECONDS
    overall_status = "completed" if elapsed >= total_duration else "running"

    return {
        "execution_id": "EXEC-001",
        "status": overall_status,
        "started_at": effective_started_at,
        "agents": agents,
    }
