# Requisitos: o que o sistema faz 📋

**Requisito funcional (RF)** = uma coisa que o sistema faz ("cadastrar pedido").
**Requisito não funcional (RNF)** = uma qualidade ("funciona no celular", "só entra com senha").

Esta versão junta o **board do FigJam** (Confeite-se) com o plano inicial. Coluna "Origem":
**board** = veio do FigJam · **plano** = sugestão do planejamento · **mãe** = confirmado na entrevista.
Depois da entrevista, troque pra "mãe" o que ela confirmar e risque o que ela não quiser.

**Marcas (11/12):** ✅ feito no front · 🟡 parte feita · sem marca = ainda não começou.
"Feito no front" = a tela funciona com dados de exemplo; salvar de verdade vem com a API no TCC 2.

## Camada 1 · Painel da confeiteira (MVP, até 27/01; o front do cliente vem antes, no TCC 1)

| # | Requisito | Origem |
|---|---|---|
| RF01 | Confeiteira entra com e-mail e senha 🟡 tela pronta (falta: login de verdade, 25/01) | board, plano |
| RF02 | Clientes: listar, buscar, cadastrar, editar (nome, WhatsApp, endereço, observações) 🟡 listar e buscar feitos no front (falta: cadastrar e editar) | plano |
| RF03 | Cardápio: produtos com nome, categoria (bolo, doce, salgado), preço, foto, ativo/inativo 🟡 mudar preço e pausar feitos no front (falta: foto) | board |
| RF04 | Opções do bolo: tamanhos, formatos, massas, recheios, coberturas e enfeites, cada um com preço extra ✅ feito no front | board |
| RF05 | Registrar pedido no painel (pra pedidos que chegam pelo WhatsApp) ✅ feito no front | plano |
| RF06 | Situação do pedido: aguardando sinal → confirmado → em produção → pronto → entregue, ou cancelado. **Só vira pedido de verdade (confirmado) depois que o cliente paga a primeira metade.** Pedido nunca é apagado ✅ feito no front (salvar no banco em 27/01) | mãe |
| RF07 | Agenda: pedidos de hoje e da semana em ordem de horário; é a tela inicial ✅ feito no front | board, plano |

## Camada 2 · Lado do cliente (telas até 11/12, ligado na API em 20/01)

| # | Requisito | Origem |
|---|---|---|
| RF08 | Página pública com o cardápio e fotos, aberta pelo link do Instagram, sem login 🟡 cardápio feito no front (falta: fotos, junto com a RF24) | board |
| RF09 | Montar o bolo passo a passo (tamanho → formato → massa → recheio → cobertura → enfeites) vendo **quanto cada escolha soma no preço** (ex.: recheio Nutella + R$ 15) e o subtotal. Os valores são cadastrados pela confeiteira junto com o cardápio (por enquanto, valores de exemplo) ✅ feito no front | board, Fabo |
| RF10 | Adicionar doces e salgados ao pedido (carrinho) ✅ feito no front | board |
| RF11 | Escolher retirada ou entrega, endereço e data/hora, respeitando antecedência mínima e dias bloqueados 🟡 feito no front, menos os dias bloqueados (junto com a RF18) | board |
| RF12 | Enviar o pedido sem criar conta (nome + WhatsApp); ele cai como "novo" no painel ✅ feito no front (salvar de verdade em 22/01) | board (ajustado) |
| RF13 | Confeiteira confirma o orçamento (pode ajustar o valor); cliente acompanha a situação por um link com código 🟡 o código do pedido já aparece no fim (falta: ajustar o valor e a tela de acompanhar) | board |

## Camada 3 · Dinheiro (até 31/01)

| # | Requisito | Origem |
|---|---|---|
| RF14 | Pagamentos do pedido: sinal e restante, valor, forma (Pix, dinheiro, cartão), data 🟡 o detalhe mostra total, sinal e o que falta (falta: forma e data de cada pagamento) | board, plano |
| RF15 | Cliente paga o sinal por Pix (QR code gerado pelo sistema) e o pedido **é confirmado sozinho** quando o pagamento cai (gateway + webhook). Plano B: botão "Recebi o sinal" pra confeiteira 🟡 plano B feito no front (Pix de verdade em 01/02) | mãe |
| RF16 | Resumo do mês: total vendido, recebido, a receber, produtos mais vendidos (os cartões da agenda já mostram pedidos do mês e a receber) | plano |

## Camada 4 · Extras (só se sobrar tempo, em ordem)

| # | Requisito | Origem |
|---|---|---|
| RF17 | Botão que abre o WhatsApp do cliente com mensagem pronta ("seu pedido está pronto!") 🟡 botão do WhatsApp feito (falta: a mensagem pronta) | plano |
| RF18 | Calendário de dias livres e limite de pedidos por dia | board |
| RF19 | Cliente deixa avaliação depois da entrega; avaliações aparecem no cardápio | board |
| RF21 | IA pra ajudar o cliente a montar o pedido / tirar dúvidas | board |
| RF22 | Várias confeitarias no mesmo sistema (cada uma com seu painel e link) | board |
| RF23 | Prévia desenhada do bolo, mudando conforme o cliente escolhe (tamanho, formato, cobertura) ✅ feito no front | Fabo, 11/12 |
| RF24 | Galeria com fotos de bolos que a mãe já fez, pra servir de referência ao cliente | Fabo, 11/12 |
| RF25 | Observações separadas em campos (frase no bolo, restrições, cores...) em vez de um texto só ✅ feito no front | Fabo, 11/12 |
| RF26 | Painel instalável como app no PC e no celular da mãe (PWA) | Fabo, 11/12 |
| RF27 | Não deixar escolher combinação que a confeitaria não faz (ex.: pasta americana só a partir de 20 cm) | pesquisa, 11/12 |

## Não funcionais

| # | Requisito |
|---|---|
| RNF01 | Feito primeiro pro **celular** (cliente e mãe usam no celular) ✅ testado em 390 px (celular) e 1366 px (PC) |
| RNF02 | Senha guardada com hash (bcrypt/argon2); painel protegido por token JWT |
| RNF03 | Publicado com HTTPS e link fixo |
| RNF04 | Backup automático diário do banco, com restauração testada |
| RNF05 | LGPD: aviso de privacidade no pedido; dados usados só pra entregar o pedido ✅ aviso na revisão do pedido |
| RNF06 | Em português, datas dd/mm/aaaa, dinheiro em R$ ✅ feito no front |
| RNF07 | Letra grande e poucos cliques (combinar com a mãe) |
| RNF08 | Testes automáticos (pytest) das regras principais: login, pedido, situação, pagamento (no front já tem 10 testes com Vitest ✅) |

## Decisões tomadas (por quê, pro documento)
- **Regra da mãe: sinal de 50% aprova o pedido.** Antes disso ele fica "aguardando sinal" e não
  entra na produção. A outra metade é paga na entrega/retirada. Há alguns dias de antecedência
  (quantos? a confirmar).
- **Cliente não cria conta**: menos atrito pra quem vem do Instagram; nome + WhatsApp bastam pra
  confeiteira falar com ele. O link com código substitui o login.
- **Pedido nunca é apagado**, só muda de situação: senão o resumo do mês perde a história.
- **Pix com confirmação automática**: o objetivo do sistema é a mãe gastar menos tempo conversando e
  conferindo pagamento e mais tempo produzindo. O botão manual fica como plano B.
- **Uma confeitaria só** (a da mãe) na entrega do TCC; várias confeitarias é trabalho futuro.
- **Dois sistemas (11/12):** o site do cliente (aberto, pelo link do Instagram) e o painel da
  confeiteira (fica no PC da mãe, com login). Não há link de um pro outro. Os dois usam a mesma API
  e o mesmo banco. Separar deixa mais seguro (o site público nem tem o código do painel) e mais
  simples pra cada um.
- **Painel primeiro (11/12):** a mãe é quem mais usa. Ela testa o painel antes, e depois vem o
  site do cliente.
- **Pagar o sinal faz parte do pedido:** o pedido só entra na produção depois do sinal. No site do
  cliente, o Pix do sinal tem que ficar bem claro como o passo final.

## Fora do escopo
- Nota fiscal, app nas lojas (Play Store/App Store), conta com senha pro cliente, cálculo de frete.

## Checklist
- [ ] Ajustei a tabela com o que saiu da entrevista
- [ ] Mostrei pra mãe e ela concordou com as camadas
- [ ] O pedido do cliente salva no banco até 19/01 (checkpoint)
