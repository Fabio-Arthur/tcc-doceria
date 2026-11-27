# Confeite-se 🧁

Sistema de pedidos pra doceria da minha mãe, feito pra **ser usado de verdade**. TCC solo na
Proway, com entrega até **17/02/2027**.

- **Cliente:** entra pelo link do Instagram, vê o cardápio, monta o bolo e faz o pedido.
- **Confeiteira:** recebe o pedido no painel, confirma o orçamento e acompanha a agenda, o pagamento
  e o resumo do mês.

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Tela | Angular 22 (signals, componentes standalone) |
| API | Python 3.14 + FastAPI |
| Banco | PostgreSQL 17 + SQLAlchemy + Alembic (migrações) |
| Login | JWT + senha com hash (argon2) |
| Testes | pytest (API) e Vitest (tela) |

## Pastas

```
backend/    API em FastAPI       (app/models, app/schemas, app/routers, alembic/, tests/)
frontend/   telas em Angular     (src/app/publico = cliente, src/app/painel = confeiteira)
docs/       cronograma e requisitos por camada
DIARIO.md   3 linhas por dia de trabalho (vira a seção "Desenvolvimento" do TCC)
```

## Rodar no computador

Precisa de: Docker, [uv](https://docs.astral.sh/uv/) e Node 22+.

```bash
# 1. Banco (PostgreSQL no Docker)
docker compose up -d

# 2. API  →  http://localhost:8000/docs
cd backend
cp .env.example .env        # só na primeira vez; depois troque o JWT_SECRET
uv sync
uv run alembic upgrade head
uv run fastapi dev app/main.py

# 3. Tela  →  http://localhost:4200   (em outro terminal)
cd frontend
npm install
npm start
```

Testes: `cd backend && uv run pytest` · `cd frontend && npm test`

## Andamento

Construído em camadas, e cada uma funciona sozinha (detalhes em [docs/requisitos.md](docs/requisitos.md)):

- [ ] **1 · Painel** (até 10/01): login, clientes, cardápio, pedidos, agenda
- [ ] **2 · Cliente** (até 24/01): cardápio público, montar bolo, fazer pedido, acompanhar
- [ ] **3 · Dinheiro** (até 31/01): sinal com Pix manual, resumo do mês
- [ ] **4 · Extras**: WhatsApp, calendário de dias livres, avaliações, pagamento online, IA

Já feito: estrutura do projeto, visual (cores, botões, mascote) e a tela inicial do cliente com
cardápio de exemplo.
