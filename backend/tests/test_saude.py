from fastapi.testclient import TestClient

from app.main import app

cliente = TestClient(app)


def test_api_esta_no_ar():
    resposta = cliente.get("/saude")
    assert resposta.status_code == 200
    assert resposta.json() == {"status": "ok"}
