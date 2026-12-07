from fastapi.testclient import TestClient

from app.demo.northline import QUESTION, RUN_ID, SLO_MS
from app.main import app

client = TestClient(app)


def test_overview_uses_northline_seed() -> None:
    response = client.get("/api/v1/demo/overview")

    assert response.status_code == 200
    body = response.json()
    assert body["organization"] == "Northline"
    assert body["question"] == QUESTION
    assert body["open_incident"]["id"] == "INC-1842"
    assert body["pending_approval"]["id"] == "apr_checkout_review"
    assert body["kpis"][0]["value"] == "520 ms"


def test_monitoring_lists_the_fixed_graph() -> None:
    response = client.get("/api/v1/demo/monitoring")

    assert response.status_code == 200
    body = response.json()
    assert body["run_id"] == RUN_ID
    assert body["run_status"] == "awaiting_approval"
    assert [node["id"] for node in body["nodes"]] == [
        "intent_router",
        "knowledge_agent",
        "analytics_agent",
        "briefing_agent",
        "action_normalizer",
        "policy_critic",
        "human_approval",
        "persist",
    ]
    assert body["events"][-2]["status"] == "awaiting_approval"
    assert body["events"][-1]["status"] == "pending"


def test_analytics_snapshot_has_fourteen_days() -> None:
    response = client.get("/api/v1/demo/analytics")

    assert response.status_code == 200
    body = response.json()
    assert body["slo_ms"] == SLO_MS
    assert len(body["points"]) == 14
    assert body["points"][-1]["checkout_p95_ms"] == 520


def test_approvals_queue_has_the_sample_proposal() -> None:
    response = client.get("/api/v1/demo/approvals")

    assert response.status_code == 200
    items = response.json()["items"]
    assert len(items) == 1
    assert items[0]["type"] == "schedule_review"
    assert items[0]["status"] == "pending"
