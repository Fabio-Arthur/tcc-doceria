import { TestBed } from '@angular/core/testing';
import { GRUPOS_DO_BOLO } from '../dados/cardapio-exemplo';
import { PedidoEmAndamento } from './pedido-em-andamento';

describe('Pedido do cliente (subtotal e sinal)', () => {
  let pedido: PedidoEmAndamento;

  beforeEach(() => {
    TestBed.resetTestingModule();
    localStorage.clear();
    pedido = TestBed.inject(PedidoEmAndamento);
  });

  /** Escolhe uma opção pelo nome, ex.: escolher('Recheio', 'Nutella') */
  function escolher(titulo: string, nome: string) {
    const grupo = GRUPOS_DO_BOLO.find((g) => g.titulo === titulo)!;
    pedido.escolher(grupo, grupo.opcoes.find((o) => o.nome === nome)!);
  }

  it('cada escolha soma no subtotal, e o sinal é a metade', () => {
    escolher('Tamanho', '20 cm'); // 140
    escolher('Recheio', 'Nutella'); // + 25

    expect(pedido.subtotal()).toBe(165);
    expect(pedido.sinal()).toBe(82.5);
  });

  it('o bolo só fica completo com as 5 escolhas', () => {
    escolher('Tamanho', '20 cm');
    expect(pedido.boloCompleto()).toBe(false);

    escolher('Formato', 'Redondo');
    escolher('Massa', 'Chocolate');
    escolher('Recheio', 'Brigadeiro');
    escolher('Cobertura', 'Ganache');
    expect(pedido.boloCompleto()).toBe(true);
  });

  it('a quantidade de docinhos nunca fica negativa', () => {
    const brigadeiro = { id: 'brigadeiro', nome: 'Brigadeiro', icone: '', categoria: 'Docinhos' as const, precoUnitario: 1.8, pacote: 25 };
    pedido.mudarQuantidade(brigadeiro, -1);
    expect(pedido.quantidades()['brigadeiro']).toBe(0);
  });
});
