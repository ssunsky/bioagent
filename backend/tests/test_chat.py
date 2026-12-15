from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_chat_returns_answer_and_citations() -> None:
    resp = client.post(
        "/api/chat",
        json={"message": "差异蛋白表里的 Ratio 和 P value 怎么用？"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["answer"]
    assert isinstance(data["citations"], list)
