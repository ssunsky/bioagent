from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_agent_routes_tool_recommend() -> None:
    resp = client.post(
        "/api/chat",
        json={"message": "我有 TMT 定量表，想做差异分析并出火山图"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["route"] == "tool_recommend"
    assert data["recommendations"][0]["name"] == "diff_statistics"


def test_agent_routes_skill() -> None:
    resp = client.post(
        "/api/chat",
        json={"message": "测试一下 module-recommendation 这个 skill"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["route"] == "skill"
    assert data["skills"]


def test_skill_registry_and_test() -> None:
    resp = client.get("/api/skills")
    assert resp.status_code == 200
    assert len(resp.json()) >= 3
    resp = client.post("/api/skills/module-recommendation/test")
    assert resp.status_code == 200
    data = resp.json()
    assert data["total"] >= 1
    assert data["passed"] == data["total"]
