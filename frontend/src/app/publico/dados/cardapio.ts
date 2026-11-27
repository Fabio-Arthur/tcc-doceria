/**
 * Cardápio PROVISÓRIO, só pra montar as telas antes da API existir.
 * Quando a rota GET /publico/cardapio estiver pronta, este arquivo vira um serviço que busca da API
 * (HttpClient) e os dados de exemplo somem.
 */

export type Categoria = 'bolo' | 'doce' | 'salgado';

export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  categoria: Categoria;
  preco: number;    // em reais
  unidade: string;  // "o cento", "a partir de", "a unidade"...
  emoji: string;    // no lugar da foto, por enquanto
}

export const CATEGORIAS: { valor: Categoria; nome: string; emoji: string }[] = [
  { valor: 'bolo', nome: 'Bolos', emoji: '🎂' },
  { valor: 'doce', nome: 'Doces', emoji: '🍬' },
  { valor: 'salgado', nome: 'Salgados', emoji: '🥟' },
];

export const PRODUTOS_EXEMPLO: Produto[] = [
  { id: 1, nome: 'Bolo de festa', descricao: 'Você escolhe tamanho, massa, recheio e enfeites.', categoria: 'bolo', preco: 90, unidade: 'a partir de', emoji: '🎂' },
  { id: 2, nome: 'Bolo de pote', descricao: 'Ninho com morango, chocolate ou prestígio.', categoria: 'bolo', preco: 12, unidade: 'a unidade', emoji: '🍰' },
  { id: 3, nome: 'Brigadeiro gourmet', descricao: 'Chocolate belga com granulado.', categoria: 'doce', preco: 180, unidade: 'o cento', emoji: '🍫' },
  { id: 4, nome: 'Beijinho', descricao: 'Coco fresquinho com cravo.', categoria: 'doce', preco: 160, unidade: 'o cento', emoji: '🥥' },
  { id: 5, nome: 'Bombom de morango', descricao: 'Morango inteiro com brigadeiro branco.', categoria: 'doce', preco: 6, unidade: 'a unidade', emoji: '🍓' },
  { id: 6, nome: 'Coxinha', descricao: 'Frango com catupiry, massa de batata.', categoria: 'salgado', preco: 90, unidade: 'o cento', emoji: '🍗' },
  { id: 7, nome: 'Empadinha', descricao: 'Palmito ou frango.', categoria: 'salgado', preco: 100, unidade: 'o cento', emoji: '🥧' },
];
