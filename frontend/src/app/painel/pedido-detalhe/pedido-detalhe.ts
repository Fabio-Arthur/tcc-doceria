import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { corDaSituacao, nomeDaSituacao, paraData, Situacao, totalDoPedido } from '../../dados/modelos';
import { PedidosDoPainel } from '../pedidos-do-painel';

// O caminho normal de um pedido, na ordem.
const CAMINHO: Situacao[] = ['aguardando-confirmacao', 'aguardando-sinal', 'confirmado', 'em-producao', 'pronto', 'entregue'];

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-pedido-detalhe',
  styleUrl: './pedido-detalhe.scss',
  templateUrl: './pedido-detalhe.html',
})
export class PedidoDetalhe {
  private rota = inject(ActivatedRoute);
  private caderno = inject(PedidosDoPainel);

  // Pega o número do pedido do endereço (/painel/pedidos/5 → 5) e acha o pedido
  private parametros = toSignal(this.rota.paramMap);
  pedido = computed(() => {
    const id = Number(this.parametros()?.get('id'));
    // Como o caderno usa signal, quando um pedido muda, esta tela se atualiza sozinha
    return this.caderno.todos().find((p) => p.id === id);
  });

  situacao = computed(() => this.pedido()?.situacao ?? 'confirmado');
  sinalPago = computed(() => this.pedido()?.sinalPago ?? false);

  caminho = CAMINHO;

  total = computed(() => {
    const pedido = this.pedido();
    return pedido ? totalDoPedido(pedido) : 0;
  });

  /** A data do pedido como Date, pro DatePipe escrever "sexta-feira, 11 de dezembro" */
  data = computed(() => paraData(this.pedido()?.data ?? '2026-01-01'));

  /** Link que abre a conversa no WhatsApp com o cliente */
  linkWhatsapp = computed(() => {
    const numero = (this.pedido()?.whatsapp ?? '').replace(/\D/g, ''); // só os números
    return `https://wa.me/55${numero}`;
  });

  /**
   * Avisar o cliente: abre o WhatsApp da confeiteira já com a mensagem e o link de acompanhar.
   * Ela só aperta "enviar" (no TCC 2 dá pra mandar sozinho, por uma API de WhatsApp).
   */
  linkDoAviso = computed(() => {
    const pedido = this.pedido();
    if (!pedido) return '';
    const link = new URL(`acompanhar/${pedido.id}`, globalThis.document?.baseURI).href;
    const primeiroNome = pedido.cliente.split(' ')[0];
    const mensagem =
      pedido.situacao === 'aguardando-sinal'
        ? `Oi, ${primeiroNome}! Aqui é da LuAntunes Doceria. Seu pedido CS-${pedido.id} foi aceito! 🎉 Pra garantir a data, é só pagar o sinal pelo link: ${link}`
        : `Oi, ${primeiroNome}! Aqui é da LuAntunes Doceria. Você pode acompanhar o seu pedido CS-${pedido.id} por este link: ${link}`;
    return `${this.linkWhatsapp()}?text=${encodeURIComponent(mensagem)}`;
  });

  /** Qual é a próxima etapa do caminho (ou nada, se já acabou/cancelou) */
  proximaSituacao = computed(() => {
    const posicao = CAMINHO.indexOf(this.situacao());
    if (posicao === -1 || posicao === CAMINHO.length - 1) return null;
    return CAMINHO[posicao + 1];
  });

  /** A etapa do caminho já foi feita? (pra pintar a linha do tempo) */
  jaPassou(etapa: Situacao): boolean {
    return CAMINHO.indexOf(etapa) <= CAMINHO.indexOf(this.situacao());
  }

  // Os botões mandam o caderno mudar o pedido.
  // No TCC 2, o caderno chama a API (PATCH /pedidos/{id}/situacao) e o banco guarda.
  recebiOSinal(id: number) {
    // Regra da mãe: o pedido só é confirmado quando o sinal de 50% é pago
    this.caderno.receberSinal(id);
  }

  /** Nova regra (pedido da mãe e do professor): a confeiteira confere ANTES do cliente pagar */
  aceitar(id: number) {
    this.caderno.aceitar(id);
  }

  recusar(id: number) {
    if (confirm('Recusar este pedido? Avise o cliente pelo WhatsApp. Ele fica guardado como cancelado.')) {
      this.caderno.mudarSituacao(id, 'cancelado');
    }
  }

  avancar(id: number) {
    const proxima = this.proximaSituacao();
    if (proxima) this.caderno.mudarSituacao(id, proxima);
  }

  cancelar(id: number) {
    if (confirm('Cancelar este pedido? Ele não some: fica guardado como cancelado.')) {
      this.caderno.mudarSituacao(id, 'cancelado');
    }
  }

  nomeDaSituacao = nomeDaSituacao;
  corDaSituacao = corDaSituacao;
}
