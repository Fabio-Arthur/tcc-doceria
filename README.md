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
docs/       cronograma e requisitos por camada
DIARIO.md   3 linhas por dia de trabalho (vira a seção "Desenvolvimento" do TCC)
```

`frontend/` (Angular): todas as telas prontas, com dados de exemplo (TCC 1).
`backend/` (FastAPI): começa no TCC 2, em 18/12.

## Andamento

Segue os 17 encontros da Proway ([docs/cronograma.md](docs/cronograma.md)), com requisitos por
camada em [docs/requisitos.md](docs/requisitos.md):

- [x] **Telas do cliente e do painel** (até 11/12): pedido do começo ao fim, com dados de exemplo
- [ ] **API do pedido** (até 19/01): cardápio e pedidos no banco, login da confeiteira
- [ ] **Painel** (até 27/01): agenda, confirmar orçamento, situação, clientes, cardápio
      (as telas já estão prontas; falta ligar na API)
- [ ] **Dinheiro e publicação** (até 01/02): sinal com Pix manual, resumo do mês, no ar, piloto
- [ ] **Extras**: WhatsApp, calendário de dias livres, avaliações, pagamento online, IA
