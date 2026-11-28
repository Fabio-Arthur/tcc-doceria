# Cronograma por encontro 📅

Sistema do professor: https://franciscosens.github.io/super-dev-09-tcc-cronograma/cronograma-tcc-standalone.html

**Como funciona:** o dia do encontro é o dia de **mostrar**. A semana antes é quando eu **faço**.
- No início do encontro: colo o "Pro sistema" no planejamento.
- No fim: marco o status, digo o que ficou pronto e como, e colo o link do commit.
- **Uma entrega só conta se estiver no GitHub e rodar na demonstração.**

---

## TCC 1 · Front-end (Angular)

### E1 · 06/11 · Ideação ✅
**Pro sistema:** Ideação do projeto: board no FigJam (problema, público-alvo, fluxo do pedido) e
protótipo das telas do cliente no Figma.

### E2 · 27/11 · Planejamento ✅
**Pro sistema:** Planejamento: requisitos, cronograma por encontro e repositório no GitHub.

### E3 · 04/12 · Painel da confeiteira
**Pro sistema:** Painel da confeiteira com pedidos de exemplo: dashboard (cartões de resumo e
calendário de pedidos), lista de pedidos, detalhe do pedido e login da confeiteira (o cliente não
precisa de conta).

**Na semana:**
- [ ] Criar o projeto Angular e rodar no navegador
- [x] Rabiscar o dashboard (menu, 4 cartões, calendário)
- [ ] Dashboard: cartões de resumo
- [ ] Dashboard: calendário de pedidos
- [ ] Lista de pedidos com pedidos de exemplo
- [ ] Detalhe do pedido (clicar no cartão abre)
- [ ] Login da confeiteira (só o visual)
- [ ] Commit + push

### E4 · 11/12 · Telas do cliente
**Pro sistema:** Telas do cliente com dados de exemplo: início com cardápio, monte seu bolo,
decoração e extras, revisão e envio do pedido.

**Na semana:**
- [ ] Início com cardápio (bolos, doces, salgados)
- [ ] Monte seu bolo (tamanho, formato, massa, recheio, cobertura)
- [ ] Decoração e extras + observações
- [ ] Revisão (nome, WhatsApp, retirada/entrega, data) e "pedido enviado"
- [ ] Subtotal que muda conforme as escolhas
- [ ] Commit + push

---

## TCC 2 · Back-end (Python)

### E5 · 18/12 · Banco de dados
**Pro sistema:** Desenho do banco de dados (tabelas e relacionamentos). Projeto FastAPI criado e
conectado ao PostgreSQL.

**Na semana:**
- [ ] Desenhar as tabelas no papel e revisar com o Claude
- [ ] Passar pro dbdiagram.io (vira imagem pra apresentação)
- [ ] Criar o projeto FastAPI e rodar
- [ ] PostgreSQL no Docker e a API conectando nele
- [ ] Commit + push

### 🎄 19/12 a 19/01 · férias
Sem encontro. Se der, adianto o E6 (cardápio na API). Natal é a época mais corrida da doceria.

### E6 · 20/01 · API do cardápio
**Pro sistema:** Endpoint GET /cardapio. A tela de início do cliente mostra o cardápio vindo do banco.

**Na semana:**
- [ ] Tabelas do cardápio e das opções do bolo (models + migração)
- [ ] Cadastrar o cardápio de verdade da mãe no banco
- [ ] GET /cardapio
- [ ] Angular buscando da API no lugar dos dados de exemplo

### E7 · 22/01 · Pedido salvo
**Pro sistema:** Endpoint POST /pedidos. O pedido do cliente é salvo no banco com o valor calculado
pela API.

**Na semana:**
- [ ] Tabelas de cliente, pedido e itens do pedido
- [ ] POST /pedidos (a API calcula o valor, não confia no front)
- [ ] Tela de revisão enviando o pedido de verdade

### E8 · 25/01 · Login
**Pro sistema:** Login da confeiteira (senha com hash e token JWT). O painel só abre com login.

**Na semana:**
- [ ] Tabela de usuário, senha com hash
- [ ] POST /login devolvendo o token
- [ ] Angular guardando o token e bloqueando o painel sem login

### E9 · 27/01 · Agenda
**Pro sistema:** Endpoint GET /pedidos. A lista de pedidos do painel vem do banco, filtrada por dia
e semana.

**Na semana:**
- [ ] GET /pedidos com filtro de data (só com login)
- [ ] Lista e detalhe do painel usando a API

### E10 · 29/01 · Situação do pedido
**Pro sistema:** Endpoint para mudar a situação do pedido (confirmado, em produção, pronto, entregue,
cancelado), usado pelo detalhe do pedido.

**Na semana:**
- [ ] PATCH /pedidos/{id}/situacao
- [ ] Botões no detalhe do pedido
- [ ] Cliente vê a situação na tela "acompanhar pedido"

### E11 · 01/02 · Pagamento
**Pro sistema:** Pagamento do sinal por Pix com confirmação automática: a API gera o QR code e,
quando o pagamento cai, o pedido é confirmado sozinho (webhook).

**Na semana:**
- [ ] Escolher o serviço de pagamento (Mercado Pago, Asaas, Efí...) e criar conta de teste
- [ ] Tabela de pagamentos
- [ ] API gera o Pix do sinal (QR code + copia e cola) na tela do cliente
- [ ] Webhook: o serviço avisa a API que pagou → pedido vira "confirmado"
- [ ] Plano B: botão "Recebi o sinal" no painel

### E12 · 03/02 · Publicação
**Pro sistema:** Publicação: front, API e banco no ar com link.

**Na semana:**
- [ ] Banco na nuvem, API e front publicados
- [ ] Testar o pedido inteiro pelo celular
- [ ] Backup do banco

### E13 · 05/02 · Piloto
**Pro sistema:** Piloto: a confeiteira usando o sistema com pedidos reais, e correção do que ela
apontar.

**Na semana:**
- [ ] Mãe usando com pedidos reais
- [ ] Anotar o que ela reclamar e corrigir
- [ ] Pegar um depoimento dela pra apresentação
- 🧊 Daqui pra frente: nada de funcionalidade nova

### E14 · 10/02 · Ajustes
**Pro sistema:** Ajustes finais e testes automáticos das rotas principais.

### E15 · 12/02 · Ensaio
**Pro sistema:** Ensaio da apresentação e vídeo da demonstração (plano B).

### E16 · 15/02, E17 · 17/02 e 19/02 · Apresentação 🎓
15 min (10 de fala + 5 de perguntas):
1. Problema e público (1 min)
2. Demonstração ao vivo: o pedido do começo ao fim (5 min)
3. Arquitetura: Angular → API Python → banco (2 min)
4. Maior dificuldade e como resolvi (1 min)
5. Próximo passo (1 min)
