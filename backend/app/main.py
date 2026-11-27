"""Ponto de entrada da API. Rodar em desenvolvimento:  uv run fastapi dev app/main.py

Documentação automática (pra testar as rotas no navegador): http://localhost:8000/docs
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings

app = FastAPI(title="Confeite-se API", version="0.1.0")

# CORS: o navegador bloqueia um site (o Angular, na porta 4200) chamando outro endereço (a API,
# na 8000) a não ser que a API diga "esse site pode". É isso que esta parte faz.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in settings.cors_origens.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/saude")
def saude() -> dict[str, str]:
    """Rota simples pra saber se a API está no ar (a hospedagem também usa isso)."""
    return {"status": "ok"}
