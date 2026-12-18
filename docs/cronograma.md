# Cronograma semana a semana 📅

Sistema do professor: https://franciscosens.github.io/super-dev-09-tcc-cronograma/cronograma-tcc-standalone.html

**Como funciona**
- O dia do encontro é o dia de **mostrar**. Os dias antes dele são quando eu **faço**.
- No começo do encontro, colo o texto do "Pro sistema" no planejamento.
- No fim, marco o status, digo o que ficou pronto e colo o link do commit.
- **Só conta o que está no GitHub e roda na demonstração.**
- Jeito de trabalhar: o Claude escreve o código, eu leio e só aprovo se entender.
- Cada passo tem uma caixinha `[ ]`. Quando terminar, troco por `[x]`.

**Comandos que uso toda hora** (terminal do VS Code)
```
cd ~/Projetos/tcc-doceria/frontend && npm start        # roda o site em localhost:4200
npx ng serve --host 0.0.0.0                            # roda o site e libera pro celular (192.168.1.10:4200)
cd ~/Projetos/tcc-doceria/backend && uv run fastapi dev app/main.py   # roda a API em localhost:8000/docs
git status                                             # o que mudou
git add <arquivos> && git commit -m "mensagem"         # salva uma versão
git push                                               # manda pro GitHub
```

---

# TCC 1 · Front-end (Angular) · prof. Francisco · sextas

## 1 · 06/11 · Ideação ✅
**Pro sistema:** Ideação do projeto: board no FigJam com o problema, o público-alvo e o fluxo do pedido.

## 2 · 13/11 · Protótipo ✅
**Pro sistema:** Protótipo das telas do cliente no Figma (início, monte seu bolo, decoração, revisão).

## 3 · 27/11 · Planejamento ✅
**Pro sistema:** Planejamento: requisitos, cronograma, tecnologias (Angular, FastAPI, PostgreSQL) e
repositório no GitHub.

## 4 · 04/12 · Painel da confeiteira: dashboard ✅
**Pro sistema:** Projeto Angular criado e dashboard da confeiteira com pedidos de exemplo: menu,
cartões de resumo e calendário do mês (clicar no dia mostra os pedidos dele). Funciona no PC e
no celular.

- [x] Criar o projeto Angular e rodar no navegador
- [x] Rota `/painel` com o dashboard
- [x] Cartões de resumo (pedidos, entregas, retiradas, a receber)
- [x] Calendário com os pedidos de cada dia
- [x] Abrir no celular pela rede de casa
- [x] Commit + push

## 5 · 11/12 · Todas as telas do front ✅
**Meta:** terminar o painel e fazer as telas do cliente. **Fim do TCC 1: todas as telas prontas,
ainda com dados de exemplo.**

**Pro sistema:** Painel completo (lista de pedidos, detalhe do pedido, login) e telas do cliente
(cardápio, monte seu bolo, decoração e extras, revisão do pedido) com o subtotal mudando conforme
as escolhas.

É a semana mais cheia do TCC 1. A ordem abaixo já está pensada pra, se faltar tempo, o que ficar
de fora ser só acabamento.

**Sábado e domingo · Lista de pedidos**
- [x] Criar a tela: `npx ng g c painel/pedidos`
- [x] Colocar a rota `/painel/pedidos` no `app.routes.ts`
- [x] Tirar os pedidos de exemplo do dashboard e guardar num lugar só, pra várias telas usarem:
      `npx ng g s painel/pedidos-exemplo`
- [x] Lista com filtro por situação (aguardando sinal, confirmado, em produção, pronto...)
- [x] Menu lateral virando link de verdade (`routerLink`) e mostrando onde estou
- [x] Testar no celular

**Segunda · Detalhe do pedido**
- [x] `npx ng g c painel/pedido-detalhe` + rota `/painel/pedidos/:id`
- [x] Mostrar tudo: itens (bolo, docinhos, salgados), massa, recheio, cobertura, decoração, tema,
      entrega ou retirada (endereço), data e hora, preço de cada coisa, total, sinal pago ou não
- [x] Clicar num pedido (no dashboard ou na lista) abre o detalhe
- [x] Botões de situação só no visual (a função de verdade vem no TCC 2)

**Terça · Login da confeiteira (só o visual)**
- [x] `npx ng g c painel/login` + rota `/login`
- [x] Campos de e-mail e senha, botão "Entrar" que por enquanto só leva pro painel
- [x] Commit + push do painel

**Quarta · Cliente: início e cardápio**
- [x] `npx ng g c cliente/inicio` + rota `/` (o cliente entra direto, sem conta)
- [x] Cardápio em cartões: bolos, doces, salgados (preços de exemplo)

**Quinta · Cliente: monte seu bolo, decoração e revisão**
- [x] `npx ng g c cliente/monte-seu-bolo`: tamanho, formato, massa, recheio, cobertura. Cada
      opção mostra quanto soma no preço
- [x] Decoração, extras e observações
- [x] Revisão: nome, WhatsApp, entrega/retirada, data, subtotal e o aviso do sinal de 50%
- [x] Testar tudo no celular (o cliente usa principalmente celular)
- [x] Commit + push

**Sexta (encontro):** mostrar o pedido de exemplo do começo ao fim e as telas do painel.

**Feito no dia 11/12, depois da conversa com o Fabo** (painel primeiro, dois sistemas):
- [x] Ícones de verdade (Phosphor) e logo de cupcake no lugar dos emojis
- [x] Tirar os links entre o site do cliente e o painel (vão virar dois sistemas)
- [x] Agenda abrindo no dia de hoje, com setas pra trocar de mês
- [x] Quadro "produzir nos próximos 7 dias" (soma bolos, docinhos e salgados)
- [x] Novo pedido: anotar pedido que chegou pelo WhatsApp
- [x] Cardápio: mudar preço, pausar e criar opções
- [x] Clientes: quem já pediu, quantas vezes e quanto gastou
- [x] Botões do detalhe ("Recebi o sinal", "Marcar como pronto") mudando o pedido em todas as telas
- [x] Pesquisa de sistemas parecidos (docs/pesquisa-sites-parecidos.md)
- [x] Desenho do bolo que muda conforme o cliente escolhe (o diferencial!)
- [x] Painel no celular: pedidos de hoje e o que produzir aparecem primeiro
- [x] Detalhes do pedido em campos (frase no bolo, restrições) e o sinal como etapa 4
- [x] 10 testes automáticos das regras principais (`npm test`)
- [x] Desenho do bolo centralizado no prato (o bolo saía pra fora)
- [x] Aviso de privacidade na revisão: pra que servem o nome e o WhatsApp (RNF05, LGPD)
- [x] Slides da apresentação do TCC 1 (16 slides com prints das telas)

## 12 a 17/12 · Fechar o TCC 1 (antes do primeiro encontro do TCC 2)
- [x] Mandar pro GitHub os commits do dia 11/12 (`git push`)
- [ ] Conferir o DIARIO.md de 04/12 e 11/12 (rascunho do Claude) e ajustar com as minhas palavras
- [ ] Ler o código todo com calma (dia de estudo)
- [ ] Mostrar o painel pra mãe e anotar o que ela achar
- [ ] Separar em dois projetos (cliente e painel), juntos, pra entender
- [ ] (opcional) Prévia no ar pros colegas verem (GitHub Pages), só com dados de exemplo
      → preparado em `.github/workflows/publicar-site.yml` (ainda fora do GitHub: o login do `gh`
      precisa da permissão `workflow`). Só publicar depois de separar o painel do site do cliente.

## 18/12 · O que aconteceu de verdade (encontro 5 do TCC 1 no sistema do professor)
O plano era começar o banco e a API, mas o professor e a mãe pediram uma mudança importante no
fluxo do pedido, e a semana foi pra ela e pro site no celular.
- [x] A confeiteira confirma ANTES do cliente pagar: cartão "Pra conferir", Aceitar/Recusar no painel
- [x] Protótipo do cliente no celular (docs/prototipos/cliente-celular.html) com as leis de UX
- [x] Monte seu bolo com gaveta, desenho novo, docinhos em abas, revisão em blocos, início com foto
- [x] Acompanhar o pedido: linha do tempo, link pro WhatsApp e botão no painel pra avisar o cliente
- [x] Logo da LuAntunes no painel (sai o nome Confeite-se)
- [x] Slides atualizados e diário do sistema do professor preenchido
- [ ] **Atrasado:** desenho do banco, projeto FastAPI e conexão com o PostgreSQL (abaixo) →
      adiantar nas férias, junto com a API do cardápio, antes de 20/01

---

# TCC 2 · Back-end (Python) · prof. Francisco

## 1 · 18/12 · Banco de dados e API rodando
**Meta:** o desenho do banco pronto e a API Python conversando com ele.

**Pro sistema:** Desenho do banco de dados (tabelas e relacionamentos). Projeto FastAPI criado e
conectado ao PostgreSQL rodando no Docker.

**Sáb a seg · Desenhar o banco** (aula sobre banco antes)
- [ ] Listar as tabelas no papel: cardápio, opções do bolo, cliente, pedido, itens do pedido,
      pagamento, usuário (confeiteira)
- [ ] Revisar com o Claude: o que liga com o quê e por quê
- [ ] Passar pro https://dbdiagram.io e salvar a imagem em `docs/` (vai pra apresentação)

**Ter e qua · Criar a API**
- [ ] Criar o projeto:
      ```
      cd ~/Projetos/tcc-doceria
      uv init backend --app
      cd backend
      uv add "fastapi[standard]" sqlalchemy "psycopg[binary]" alembic pydantic-settings
      ```
- [ ] Primeira rota "olá" e abrir em http://localhost:8000/docs:
      `uv run fastapi dev app/main.py`

**Qui · Banco no Docker**
- [ ] `docker-compose.yml` na raiz com o PostgreSQL (o Claude escreve, eu entendo)
- [ ] Subir e conferir: `docker compose up -d` e `docker compose ps`
- [ ] `backend/.env` com o endereço do banco. Conferir que ele não vai pro Git:
      `git check-ignore backend/.env` (tem que mostrar o nome do arquivo)
- [ ] API conectando no banco
- [ ] Commit + push

## 🎄 19/12 a 19/01 · Férias (sem encontro, mas eu sigo fazendo)
Nas férias eu adianto os encontros 2, 3 e 4. Assim, em janeiro esses encontros viram só "mostrar
e ajustar", e sobra folga pra agenda, pro agente com IA e pro Pix, que são as partes mais difíceis.

**19 a 27/12 · Natal (semana leve)**
É a semana mais corrida da doceria, então nada de código pesado.
- [ ] Anotar com a mãe os preços de verdade: tamanhos, massas, recheios, coberturas, docinhos,
      salgados
- [ ] Perguntar o que falta: dias de antecedência, taxa e área de entrega, quantidade mínima, e o
      que acontece com pedido que não pagou o sinal

**28/12 a 03/01 · API do cardápio** → é o que mostro no encontro 2 (20/01)

**04 a 10/01 · Pedido salvo** → é o que mostro no encontro 3 (22/01)

**11 a 19/01 · Login** → é o que mostro no encontro 4 (25/01)

Os passos de cada um estão nos encontros abaixo.

## 2 · 20/01 (qua) · API do cardápio (feito nas férias: 28/12 a 03/01)
**Pro sistema:** Endpoint GET /publico/cardapio. A tela de início do cliente mostra o cardápio
vindo do banco.

- [ ] Tabelas do cardápio e das opções do bolo (models)
- [ ] Criar a migração e aplicar no banco:
      ```
      uv run alembic init migrations          # só na primeira vez
      uv run alembic revision --autogenerate -m "cardapio"
      uv run alembic upgrade head
      ```
- [ ] Cadastrar o cardápio de verdade da mãe (preços dela)
- [ ] `GET /publico/cardapio` testado no `/docs`
- [ ] Angular buscando da API: `provideHttpClient()` no `app.config.ts` e um serviço
      `npx ng g s cliente/cardapio`
- [ ] Commit + push

## 3 · 22/01 (sex) · Pedido salvo (feito nas férias: 04 a 10/01)
**Pro sistema:** Endpoint POST /publico/pedidos. O pedido do cliente é salvo no banco com o valor
calculado pela API, e começa como "aguardando sinal".

- [ ] Tabelas de cliente, pedido e itens do pedido + migração
- [ ] `POST /publico/pedidos`: a API calcula o preço pelo banco e **não confia no valor que vem do
      navegador**
- [ ] O preço de cada item fica copiado no pedido (se o cardápio mudar, o pedido antigo não muda)
- [ ] Tela de revisão enviando de verdade, com trava contra clique duplo no botão
- [ ] Primeiro teste automático: `uv add --dev pytest` e `uv run pytest`
- [ ] Commit + push

## 4 · 25/01 (seg) · Login (feito nas férias: 11 a 19/01)
**Pro sistema:** Login da confeiteira com senha protegida (hash) e token JWT. O painel só abre com
login.

- [ ] Instalar: `uv add "pwdlib[argon2]" pyjwt`
- [ ] Tabela de usuário, com a senha guardada só como hash
- [ ] `POST /login` devolvendo o token
- [ ] Rotas do painel recusam quem não tem token
- [ ] Angular guardando o token e bloqueando o painel: `npx ng g guard painel/so-com-login`
- [ ] Commit + push

## 5 · 27/01 (qua) · Agenda e situação do pedido
**Pro sistema:** Endpoints GET /pedidos (filtrado por dia e semana) e PATCH /pedidos/{id}/situacao.
O painel mostra os pedidos do banco e a confeiteira muda a situação.

- [ ] `GET /pedidos?inicio=...&fim=...` (só com login)
- [ ] Dashboard, lista e detalhe usando a API no lugar dos dados de exemplo
- [ ] `PATCH /pedidos/{id}/situacao`: confirmado → em produção → pronto → entregue (ou cancelado).
      Pedido nunca é apagado
- [ ] Botões de situação funcionando no detalhe
- [ ] Commit + push

## 6 · 29/01 (sex) · Agente de pedidos com IA (extra)
**Pro sistema:** Assistente que conversa com o cliente e monta o pedido. Ele consulta o cardápio e
usa a mesma regra de preço da API. A IA nunca calcula o preço.

Este é o **extra**. Com as férias adiantando os encontros 2 a 4, dá pra começar ele já nos dias
20 a 25/01. Se mesmo assim algo atrasar, ele sai e o tempo vai pro Pix.
- [ ] Aula: o que é um agente e o que são "ferramentas" (a IA pede, a API faz)
- [ ] Instalar: `uv add anthropic` e colocar a chave no `backend/.env` (nunca no Git)
- [ ] Ferramentas do agente: ver o cardápio e montar o pedido (chama a mesma função do POST)
- [ ] `POST /publico/assistente` + uma tela de chat simples no cliente
- [ ] Limite de mensagens por conversa (pra conta não sair cara)
- [ ] Commit + push

## 7 · 01/02 (seg) · Pagamento do sinal por Pix
**Pro sistema:** Pagamento do sinal (50%) por Pix com confirmação automática. A API gera o QR code
e, quando o pagamento cai, o pedido vira "confirmado" sozinho (webhook). Plano B: botão
"Recebi o sinal" no painel.

- [ ] Escolher o serviço (Mercado Pago, Asaas, Efí...) e criar a conta de teste
- [ ] Tabela de pagamentos + migração
- [ ] API gera o Pix do sinal (QR code + copia e cola) e mostra na tela do cliente
- [ ] Webhook: o serviço avisa a API → pedido "confirmado". Pra testar no PC, abrir um túnel:
      `cloudflared tunnel --url http://localhost:8000`
- [ ] A API confere com o serviço se pagou mesmo (não confia só no aviso)
- [ ] Plano B: botão "Recebi o sinal" no painel
- [ ] Commit + push

## 8 · 03/02 (qua) · Publicação
**Pro sistema:** Sistema no ar com link: front, API e banco publicados.

- [ ] Escolher onde publicar (com o Claude, opções grátis ou baratas)
- [ ] Gerar o front de produção: `npx ng build` (são dois: o site do cliente e o painel)
- [ ] (se der tempo) Painel instalável como app no PC e no celular da mãe (PWA, RF26)
- [ ] Banco na nuvem + migrações: `uv run alembic upgrade head`
- [ ] Senhas e chaves só nas configurações do servidor, nunca no código
- [ ] Testar o pedido inteiro pelo celular, no 4G (fora do Wi-Fi de casa)
- [ ] Backup do banco
- [ ] Commit + push

## 9 · 05/02 (sex) · Piloto
**Pro sistema:** Piloto: a confeiteira usando o sistema com pedidos reais, e correção do que ela
apontar.

- [ ] Mãe usando com pedidos reais (link no Instagram)
- [ ] Anotar tudo o que ela reclamar e corrigir o que for rápido
- [ ] Pegar um depoimento dela pra apresentação
- 🧊 **Daqui pra frente: nada de funcionalidade nova.** Só correção.

## 10 · 10/02 (qua) · Ajustes e testes
**Pro sistema:** Ajustes do piloto e testes automáticos das rotas principais (cardápio, pedido,
login, pagamento).

- [ ] Testes: `uv run pytest` passando
- [ ] Revisar tela por tela no celular e no PC
- [ ] Commit + push

## 11 · 12/02 (sex) · Ensaio
**Pro sistema:** Ensaio da apresentação e vídeo da demonstração (plano B se a internet cair).

- [ ] Slides (partir dos slides do TCC 1 e trocar os prints pelos do sistema no ar)
- [ ] Gravar o vídeo do pedido do começo ao fim
- [ ] Treinar as perguntas da banca: "por que fez assim?" (banco, sinal, login, preço na API)

## 12 e 13 · 15/02 (seg) e 17/02 (qua) · Apresentação 🎓
15 min (10 de fala + 5 de perguntas):
1. Problema e público (1 min)
2. Demonstração ao vivo: o pedido do começo ao fim (5 min)
3. Arquitetura: Angular → API Python → banco (2 min)
4. Maior dificuldade e como resolvi (1 min)
5. Próximo passo (1 min)
