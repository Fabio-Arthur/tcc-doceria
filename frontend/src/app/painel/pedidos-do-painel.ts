import { computed, Injectable, signal } from '@angular/core';
import { Pedido, Situacao } from '../dados/modelos';
import { PEDIDOS_EXEMPLO } from '../dados/pedidos-exemplo';

// O "caderno de pedidos" do painel: guarda a lista e as mudanças num lugar só.
// Todas as telas do painel (dashboard, lista, detalhe, novo pedido) usam este mesmo caderno,
// então o que muda numa tela aparece nas outras.
//
// Por enquanto fica só na memória (recarregou a página, volta ao exemplo).
// No TCC 2, cada método aqui chama a API e o banco guarda de verdade.
@Injectable({ providedIn: 'root' })
export class PedidosDoPainel {
  // structuredClone = faz uma cópia, pra não mexer nos dados de exemplo originais
  private lista = signal<Pedido[]>(structuredClone(PEDIDOS_EXEMPLO));

  /** Todos os pedidos (só leitura: pra mudar, usa os métodos abaixo) */
  todos = this.lista.asReadonly();

  /** Pedidos que contam na agenda (cancelado não conta) */
  naAgenda = computed(() => this.lista().filter((p) => p.situacao !== 'cancelado'));

  buscar(id: number): Pedido | undefined {
    return this.lista().find((p) => p.id === id);
  }

  mudarSituacao(id: number, situacao: Situacao) {
    this.alterar(id, (pedido) => ({ ...pedido, situacao }));
  }

  /** Regra da mãe: chegou o sinal de 50% → o pedido está confirmado */
  receberSinal(id: number) {
    this.alterar(id, (pedido) => ({ ...pedido, sinalPago: true, situacao: 'confirmado' }));
  }

  /** Pedido que chegou pelo WhatsApp ou telefone e a confeiteira anotou no painel */
  adicionar(novo: Omit<Pedido, 'id'>): number {
    const id = Math.max(0, ...this.lista().map((p) => p.id)) + 1;
    this.lista.update((antiga) => [...antiga, { ...novo, id }]);
    return id;
  }

  /** Troca um pedido pela versão alterada (sem apagar nada) */
  private alterar(id: number, mudanca: (pedido: Pedido) => Pedido) {
    this.lista.update((antiga) => antiga.map((p) => (p.id === id ? mudanca(p) : p)));
  }
}
