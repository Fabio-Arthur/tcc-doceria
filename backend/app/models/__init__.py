"""Tabelas do banco (SQLAlchemy). 👉 PARTE SUA, Fabo.

Cada tabela é uma classe que herda de `Base`. Exemplo do formato (apague quando fizer as suas):

    from sqlalchemy import String
    from sqlalchemy.orm import Mapped, mapped_column

    class Cliente(Base):
        __tablename__ = "clientes"

        id: Mapped[int] = mapped_column(primary_key=True)
        nome: Mapped[str] = mapped_column(String(120))
        whatsapp: Mapped[str] = mapped_column(String(20))

Faça um arquivo por assunto (clientes.py, produtos.py, pedidos.py...) e importe as classes aqui
embaixo: o Alembic só "enxerga" as tabelas importadas neste arquivo.

Antes de escrever, desenhe o banco (docs/requisitos.md) e me mostra pra revisar.
"""

from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    pass


# from app.models.clientes import Cliente  # noqa: E402,F401
