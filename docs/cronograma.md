# Cronograma até 17/02 📅

11 semanas, ~10h por semana (mais nas férias, se der). Dezembro é a época mais corrida da doceria,
então as semanas 4 e 5 são leves de propósito.

**Aprender fazendo:** Angular e FastAPI vão ser aprendidos **no próprio projeto**. Cada semana tem
um 📚 com o mínimo pra estudar antes de codar. Não precisa terminar curso nenhum.

**Se atrasar:** corta da camada 4, depois da 3. **Nunca** corta teste, backup nem documento.

---

## Semana 1 · 30/11 a 06/12: entender o problema
- [ ] Mandar as perguntas pra Proway principalmente:
      **Angular + FastAPI é aceito?**
- [ ] Entrevistar a mãe incluindo as perguntas do lado do cliente
- [ ] Observar um dia de trabalho dela (como chega um pedido? onde anota?)
- [ ] Salvar o export do board do FigJam em `docs/board-figjam.png`
- [x] Repositório no GitHub, estrutura do back e do front, primeira tela (27/11)
- [ ] 📚 FastAPI: tutorial oficial até "Path/Query Parameters" e "Request Body"
- [ ] 📚 Python: o básico da fase 1 do roteiro (funções, dicionários, classes simples)

## Semana 2 · 07/12 a 13/12: decidir, desenhar e publicar o "olá"
- [ ] Ajustar `docs/requisitos.md` com a entrevista e mostrar pra mãe
- [ ] Desenhar o banco no papel e passar pro dbdiagram **Claude revisa**
- [ ] Rabiscar as telas no papel, testar com a mãe, depois remontar no Figma 
- [ ] Projeto `backend/` (FastAPI) e `frontend/` (Angular) criados, um chamando o outro
- [ ] **Deploy do "olá mundo"**: API + tela no ar com link (vai doer agora, não em janeiro)
- [ ] 📚 Angular: tutorial oficial "First App" (componentes, rotas, serviço chamando API)

## Semana 3 · 14/12 a 20/12: a base
- [ ] PostgreSQL ligado, tabelas criadas com SQLAlchemy + Alembic (migração)
- [ ] Login da confeiteira: senha com hash, token JWT
- [ ] Angular: tela de login, guarda de rota (sem login não entra no painel)
- [ ] Primeiros testes com pytest (login certo, login errado)
- [ ] 📚 FastAPI: "Security" (OAuth2 + JWT) e "SQL Databases"

## Semana 4 · 21/12 a 27/12 (Natal, leve)
- [ ] Clientes: API + tela (listar, buscar, criar, editar)
- [ ] Mostrar pra mãe no celular (5 minutos, depois do Natal)

## Semana 5 · 28/12 a 03/01 (Ano Novo, leve)
- [ ] Cardápio: produtos com foto, categoria (bolo, doce, salgado), preço, ativo/inativo
- [ ] Opções do bolo: tamanhos, formatos, massas, recheios, coberturas, enfeites (com preço extra)
- [ ] DIARIO em dia

## Semana 6 · 04/01 a 10/01: o coração 🔴 CHECKPOINT
- [ ] Pedidos no painel: cliente + itens + data/hora + retirada/entrega + valor
- [ ] Situação do pedido: novo → confirmado → em produção → pronto → entregue (ou cancelado)
- [ ] Agenda: hoje e a semana, em ordem de horário (é a tela inicial do painel)
- [ ] Testes das regras de pedido
- [ ] **10/01: camada 1 pronta?** Se não, aplicar a regra do checkpoint (README)

## Semana 7 · 11/01 a 17/01: piloto do painel + lado do cliente
- [ ] **Mãe começa a usar o painel de verdade** (pedidos reais que chegam pelo WhatsApp)
- [ ] Página pública: cardápio com fotos (sem login)
- [ ] Montar o bolo passo a passo, com preço estimado
- [ ] 📚 Angular: formulários reativos (Reactive Forms)

## Semana 8 · 18/01 a 24/01: o cliente pede sozinho
- [ ] Carrinho (bolo + doces + salgados), retirada/entrega, endereço, data/hora
- [ ] Enviar pedido sem criar conta (nome + WhatsApp); cai como "novo" no painel
- [ ] Mãe confirma o orçamento (pode ajustar o valor); cliente acompanha por link com código
- [ ] Antecedência mínima e dias bloqueados (a mãe decide quais)
- [ ] Corrigir o que a mãe reclamou no piloto
- [ ] Testes do fluxo do cliente

## Semana 9 · 25/01 a 31/01: dinheiro + produção de verdade
- [ ] Pagamentos: sinal, restante, forma (Pix, dinheiro, cartão); Pix manual com chave/copia-e-cola
- [ ] Resumo do mês: vendido, recebido, a receber, mais vendidos
- [ ] Backup automático diário do banco **e testei restaurar**
- [ ] Aviso de privacidade (LGPD) na página do pedido
- [ ] Link no Instagram da doceria → **primeiros clientes reais**
- [ ] README do repositório caprichado (como rodar, como publicar, prints)

## Semana 10 · 01/02 a 07/02: documento
- [ ] Documento completo 
- [ ] Prints, diagrama do banco, board do FigJam, telas do Figma, depoimento da mãe
- [ ] Números reais do uso (quantos pedidos passaram pelo sistema)
- [ ] Extras da camada 4 **só** se o documento estiver adiantado

## Semana 11 · 08/02 a 14/02: banca
- [ ] Slides + roteiro da demonstração 
- [ ] Vídeo da demonstração (plano B)
- [ ] Ensaiar 3 vezes (uma pra alguém de fora)

## 15/02 a 17/02: folga pra imprevisto e entrega ✅
