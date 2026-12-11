import { Pedido, paraData, paraTexto, totalDoPedido } from './modelos';

describe('Regras básicas do pedido', () => {
  it('soma o total: quantidade × preço de cada item', () => {
    const pedido = {
      itens: [
        { nome: 'Bolo 20 cm', detalhes: [], quantidade: 1, precoUnitario: 140 },
        { nome: 'Brigadeiro', detalhes: [], quantidade: 50, precoUnitario: 1.8 },
      ],
    } as unknown as Pedido;

    expect(totalDoPedido(pedido)).toBeCloseTo(230); // 140 + 50 × 1,80
  });

  it('transforma a data em texto e volta, sem pular de dia', () => {
    expect(paraTexto(paraData('2026-12-24'))).toBe('2026-12-24');
  });
});
