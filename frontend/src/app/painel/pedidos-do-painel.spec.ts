import { TestBed } from '@angular/core/testing';
import { PedidosDoPainel } from './pedidos-do-painel';

describe('Caderno de pedidos do painel', () => {
  let caderno: PedidosDoPainel;

  beforeEach(() => {
    TestBed.resetTestingModule(); // cada teste começa com o caderno novinho
    localStorage.clear(); // e sem nada guardado no navegador
    caderno = TestBed.inject(PedidosDoPainel);
  });

  it('o pedido do site só vai pro sinal depois que a confeiteira aceita', () => {
    // O pedido 19 dos exemplos chegou pelo site e está "pra conferir"
    expect(caderno.buscar(19)?.situacao).toBe('aguardando-confirmacao');

    caderno.aceitar(19);

    expect(caderno.buscar(19)?.situacao).toBe('aguardando-sinal');
    expect(caderno.buscar(19)?.sinalPago).toBe(false); // aceitar não é pagar
  });

  it('receber o sinal confirma o pedido (regra da mãe)', () => {
    // O pedido 9 dos exemplos começa "aguardando sinal"
    caderno.receberSinal(9);

    expect(caderno.buscar(9)?.sinalPago).toBe(true);
    expect(caderno.buscar(9)?.situacao).toBe('confirmado');
  });

  it('cancelar NÃO apaga o pedido, só muda a situação', () => {
    const quantosAntes = caderno.todos().length;

    caderno.mudarSituacao(1, 'cancelado');

    expect(caderno.todos().length).toBe(quantosAntes);
    expect(caderno.buscar(1)?.situacao).toBe('cancelado');
    expect(caderno.naAgenda().some((p) => p.id === 1)).toBe(false); // mas sai da agenda
  });

  it('pedido novo ganha um número que ainda não existe', () => {
    const id = caderno.adicionar({
      data: '2026-12-30', hora: '10:00', cliente: 'Teste', whatsapp: '', entrega: false, endereco: '',
      itens: [{ nome: 'Coxinha', detalhes: [], quantidade: 25, precoUnitario: 0.9 }],
      tema: '', observacoes: '', sinalPago: false, situacao: 'aguardando-sinal',
    });

    expect(caderno.buscar(id)?.cliente).toBe('Teste');
    expect(caderno.todos().filter((p) => p.id === id).length).toBe(1);
  });
});
