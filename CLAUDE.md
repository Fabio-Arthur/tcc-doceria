# CLAUDE.md

Confeite-se: sistema de pedidos da doceria da mãe do Fabo. É o TCC solo dele na Proway, com
entrega até 17/02/2027, e vai ter uso real (clientes de verdade). Leia o README.md e o
docs/requisitos.md.

## O combinado (importante)
- **Jeito de trabalhar (desde 28/11): o Claude escreve, o Fabo comanda e aprova.** Um pedacinho por
  vez: o Fabo diz o que quer, o Claude escreve o código e explica (com analogia do dia a dia), e o
  Fabo só aprova se **entender**. O teste do entendimento: ele explica com as palavras dele o que o
  código faz, ou responde uma perguntinha. Não entendeu? Explica de novo, sem seguir adiante.
  De vez em quando, uma parte pequena ele digita sozinho, pra fixar. Tom leve, de parceiro.
- Aulas de assunto (Angular, banco, API) quando aparecer algo novo, antes do código que usa.
- Commit só depois de funcionar e ele aprovar; push só quando ele pedir.
- **CSS/estilo o Claude pode fazer** (o professor liberou).
- Nas partes principais (banco, regras do pedido/pagamento, login), ir mais devagar e garantir
  que ele saiba responder "por que fez assim?": a banca vai perguntar.
- O Fabo é iniciante: está aprendendo Angular e FastAPI neste projeto. Explique em português simples.

## Stack e comandos
(frontend/ já existe: todas as telas do TCC 1, com dados de exemplo. backend/ ainda não existe: começa
no TCC 2, em 18/12, o Fabo criando do zero e aprendendo. Ajude explicando.)
- backend/: FastAPI + SQLAlchemy 2 (Mapped/mapped_column) + Alembic + PostgreSQL, gerenciado com uv.
  `uv run fastapi dev app/main.py` · `uv run pytest` · `uv run alembic revision --autogenerate -m "..."`
- frontend/: Angular 22, componentes standalone, signals, control flow `@if/@for`,
  arquivos sem sufixo (inicio.ts / inicio.html / inicio.scss). `npm start` · `npm test` · `npx ng build`
- Banco local: `docker compose up -d` (raiz). Configuração em backend/.env (não vai pro Git).

## Convenções
- Nomes em **português** (classes, variáveis, rotas, tabelas): `Cliente`, `pedidos`, `/publico/cardapio`.
- Rotas `/publico/...` sem login (cliente); o resto exige o token da confeiteira.
- Pedido nunca é apagado: muda de situação. O preço fica copiado no item do pedido.
- Visual cartoon (linha do EduSinal): contorno de 3px chocolate, cantos redondos, sombra 3D
  embaixo. Celular primeiro, letra grande, alvo de toque ≥ 44px.
- Textos da tela em pt-BR; dinheiro em R$ (configurar LOCALE_ID pt-BR no Angular).
- Commits pequenos, mensagem em português dizendo o que mudou pra quem usa.
