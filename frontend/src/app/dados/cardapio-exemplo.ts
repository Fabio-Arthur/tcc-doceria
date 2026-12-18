import { GrupoDeOpcoes, ProdutoAvulso } from './modelos';

// Cardápio com PREÇOS INVENTADOS (os de verdade vêm da mãe e vão pro banco no TCC 2).

/** Monte seu bolo: em cada grupo, o cliente escolhe uma opção. */
export const GRUPOS_DO_BOLO: GrupoDeOpcoes[] = [
  {
    id: 'tamanho', titulo: 'Tamanho', icone: 'ph-ruler',
    opcoes: [
      { id: '15', nome: '15 cm', detalhe: 'serve 10 pessoas', preco: 90 },
      { id: '20', nome: '20 cm', detalhe: 'serve 20 pessoas', preco: 140 },
      { id: '25', nome: '25 cm', detalhe: 'serve 30 pessoas', preco: 190 },
      { id: '30', nome: '30 cm', detalhe: 'serve 45 pessoas', preco: 250 },
    ],
  },
  {
    id: 'formato', titulo: 'Formato', icone: 'ph-shapes',
    opcoes: [
      { id: 'redondo', nome: 'Redondo', preco: 0 },
      { id: 'quadrado', nome: 'Quadrado', preco: 0 },
      { id: 'retangular', nome: 'Retangular', preco: 20 },
    ],
  },
  {
    id: 'massa', titulo: 'Massa', icone: 'ph-cake',
    opcoes: [
      { id: 'baunilha', nome: 'Baunilha', preco: 0 },
      { id: 'chocolate', nome: 'Chocolate', preco: 0 },
      { id: 'cenoura', nome: 'Cenoura', preco: 0 },
      { id: 'red-velvet', nome: 'Red velvet', preco: 15 },
    ],
  },
  {
    id: 'recheio', titulo: 'Recheio', icone: 'ph-drop',
    opcoes: [
      { id: 'brigadeiro', nome: 'Brigadeiro', preco: 0 },
      { id: 'doce-de-leite', nome: 'Doce de leite', preco: 0 },
      { id: 'ninho-morango', nome: 'Ninho com morango', preco: 20 },
      { id: 'nutella', nome: 'Nutella', preco: 25 },
    ],
  },
  {
    id: 'cobertura', titulo: 'Cobertura', icone: 'ph-ice-cream',
    opcoes: [
      { id: 'chantininho', nome: 'Chantininho', preco: 0 },
      { id: 'ganache', nome: 'Ganache', preco: 20 },
      { id: 'pasta-americana', nome: 'Pasta americana', preco: 40 },
      // Naked / no acetato: sem cobertura por fora, dá pra ver as camadas
      { id: 'sem-cobertura', nome: 'Sem cobertura', detalhe: 'camadas à mostra', preco: 0 },
    ],
  },
];

/** Decoração do bolo: escolhe uma. */
export const DECORACOES: GrupoDeOpcoes = {
  id: 'decoracao', titulo: 'Decoração', icone: 'ph-flower',
  opcoes: [
    { id: 'simples', nome: 'Simples', detalhe: 'confeitos e chantilly', preco: 0 },
    { id: 'floral', nome: 'Floral', detalhe: 'flores de chantilly', preco: 30 },
    { id: 'tema', nome: 'Tema personalizado', detalhe: 'você conta o tema', preco: 50 },
  ],
};

/** Docinhos e salgados avulsos (vendidos de 25 em 25). */
export const PRODUTOS_AVULSOS: ProdutoAvulso[] = [
  { id: 'brigadeiro', nome: 'Brigadeiro', icone: 'ph-cookie', categoria: 'Docinhos', precoUnitario: 1.8, pacote: 25 },
  { id: 'beijinho', nome: 'Beijinho', icone: 'ph-cookie', categoria: 'Docinhos', precoUnitario: 1.8, pacote: 25 },
  { id: 'bicho-de-pe', nome: 'Bicho de pé', icone: 'ph-cookie', categoria: 'Docinhos', precoUnitario: 1.8, pacote: 25 },
  { id: 'coxinha', nome: 'Coxinha', icone: 'ph-bowl-food', categoria: 'Salgados', precoUnitario: 0.9, pacote: 25 },
  { id: 'quibe', nome: 'Quibe', icone: 'ph-bowl-food', categoria: 'Salgados', precoUnitario: 1.2, pacote: 25 },
  { id: 'empadinha', nome: 'Empadinha', icone: 'ph-bowl-food', categoria: 'Salgados', precoUnitario: 1.2, pacote: 25 },
  // A mãe também faz hambúrguer. Preço de exemplo: confirmar com ela (e se vende mini ou normal)
  { id: 'mini-hamburguer', nome: 'Mini hambúrguer', icone: 'ph-hamburger', categoria: 'Salgados', precoUnitario: 2.5, pacote: 25 },
];
