"""Conexão com o PostgreSQL usando SQLAlchemy.

- `engine`: a conexão em si.
- `SessionLocal`: fábrica de "sessões" (uma conversa com o banco por requisição).
- `get_db`: dependência do FastAPI. Numa rota, use `db: Session = Depends(get_db)` e o FastAPI
  abre a sessão antes e fecha depois, mesmo se der erro.
"""

from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.config import settings

engine = create_engine(settings.database_url)
SessionLocal = sessionmaker(bind=engine, autoflush=False)


def get_db() -> Generator[Session]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
