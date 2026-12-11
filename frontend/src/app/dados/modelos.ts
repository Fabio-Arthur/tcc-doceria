// Os "formulários em branco" do sistema: o formato de cada coisa.
// Quando a API existir (TCC 2), ela vai devolver dados nesse mesmo formato.

/** As etapas de um pedido. Pedido nunca é apagado: só muda de situação. */
export type Situacao =
  | 'aguardando-sinal'
  | 'confirmado'
  | 'em-producao'
  | 'pronto'
  | 'entregue'
  | 'cancelado';

/** Nome bonito e cor de cada situação, pra mostrar na tela. */
export const SITUACOES: { id: Situacao; nome: string; cor: string }[] = [
  { id: 'aguardando-sinal', nome: 'Aguardando sinal', cor: 'var(--baunilha-clara)' },
  { id: 'confirmado', nome: 'Confirmado', cor: 'var(--lilas)' },
  { id: 'em-producao', nome: 'Em produção', cor: 'var(--morango)' },
  { id: 'pronto', nome: 'Pronto', cor: 'var(--menta)' },
  { id: 'entregue', nome: 'Entregue', cor: '#e8e2dc' },
  { id: 'cancelado', nome: 'Cancelado', cor: '#f3d0d0' },
];

export function nomeDaSituacao(id: Situacao): string {
  return SITUACOES.find((s) => s.id === id)?.nome ?? id;
}

export function corDaSituacao(id: Situacao): string {
  return SITUACOES.find((s) => s.id === id)?.cor ?? 'var(--branco)';
}

/** Uma linha do pedido (ex.: "Bolo 20 cm", com os detalhes e o preço copiado). */
export interface ItemPedido {
  nome: string;
  detalhes: string[]; // ex.: ["Massa: chocolate", "Recheio: brigadeiro"]
  quantidade: number;
  precoUnitario: number; // copiado na hora do pedido: se o cardápio mudar, o pedido não muda
}

export interface Pedido {
  id: number;
  dia: number; // dia de dezembro/2026 (exemplo)
  hora: string;
  cliente: string;
  whatsapp: string;
  entrega: boolean; // true = entrega, false = retirada
  endereco: string; // vazio quando é retirada
  itens: ItemPedido[];
  tema: string;
  observacoes: string;
  sinalPago: boolean;
  situacao: Situacao;
}

/** Valor total = soma de (quantidade × preço) de cada item. */
export function totalDoPedido(pedido: Pedido): number {
  return pedido.itens.reduce((soma, item) => soma + item.quantidade * item.precoUnitario, 0);
}

// ----- Cardápio -----

/** Uma opção que o cliente pode escolher (ex.: "Recheio de Nutella", + R$ 25). */
export interface Opcao {
  id: string;
  nome: string;
  detalhe?: string; // ex.: "serve 20 pessoas"
  preco: number; // quanto essa escolha soma no preço (0 = incluso)
}

/** Um grupo de opções em que o cliente escolhe UMA (ex.: Tamanho, Massa). */
export interface GrupoDeOpcoes {
  id: string;
  titulo: string;
  icone: string;
  opcoes: Opcao[];
}

/** Docinhos e salgados: vendidos em pacotes (ex.: de 25 em 25). */
export interface ProdutoAvulso {
  id: string;
  nome: string;
  icone: string;
  categoria: 'Docinhos' | 'Salgados' | 'Outros';
  precoUnitario: number;
  pacote: number; // de quanto em quanto aumenta
}
