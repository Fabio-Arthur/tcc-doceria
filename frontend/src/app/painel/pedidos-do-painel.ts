import { computed, effect, Injectable, signal } from '@angular/core';
import { Pedido, Situacao } from '../dados/modelos';
import { PEDIDOS_EXEMPLO } from '../dados/pedidos-exemplo';

// O "caderno de pedidos" do painel: guarda a lista e as mudanças num lugar só.
// Todas as telas do painel (dashboard, lista, detalhe, novo pedido) usam este mesmo caderno,
// então o que muda numa tela aparece nas outras.
//
// Por enquanto fica guardado no NAVEGADOR (localStorage), igual um caderninho na gaveta:
// recarregou a página, continua lá. E as abas conversam: o cliente manda o pedido numa aba
// e ele aparece no painel na outra. No TCC 2, isso tudo vira a API e o banco de verdade.
const CHAVE = 'confeite-se:pedidos';

function lerDoNavegador(): Pedido[] {
  try {
    const guardado = globalThis.localStorage?.getItem(CHAVE);
    if (guardado) return JSON.parse(guardado);
  } catch {
    // guardado estragado: começa do exemplo
  }
  // structuredClone = faz uma cópia, pra não mexer nos dados de exemplo originais
  return structuredClone(PEDIDOS_EXEMPLO);
}

@Injectable({ providedIn: 'root' })
export class PedidosDoPainel {
  private lista = signal<Pedido[]>(lerDoNavegador());

  constructor() {
    // Toda vez que a lista muda, guarda no navegador
    effect(() => globalThis.localStorage?.setItem(CHAVE, JSON.stringify(this.lista())));
    // Outra aba mudou a lista? Atualiza esta também (o evento "storage" só chega nas OUTRAS abas)
    globalThis.addEventListener?.('storage', (evento) => {
      if (evento.key === CHAVE && evento.newValue) this.lista.set(JSON.parse(evento.newValue));
    });
  }

  /** Volta tudo pros pedidos de exemplo (pra recomeçar a demonstração) */
  restaurarExemplo() {
    this.lista.set(structuredClone(PEDIDOS_EXEMPLO));
  }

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

  /** A confeiteira conferiu e aceitou: agora o cliente pode pagar o sinal */
  aceitar(id: number) {
    this.alterar(id, (pedido) => ({ ...pedido, situacao: 'aguardando-sinal' }));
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
