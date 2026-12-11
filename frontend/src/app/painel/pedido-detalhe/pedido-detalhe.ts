import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { corDaSituacao, nomeDaSituacao, Situacao, totalDoPedido } from '../../dados/modelos';
import { PEDIDOS_EXEMPLO } from '../../dados/pedidos-exemplo';

// O caminho normal de um pedido, na ordem.
const CAMINHO: Situacao[] = ['aguardando-sinal', 'confirmado', 'em-producao', 'pronto', 'entregue'];

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-pedido-detalhe',
  styleUrl: './pedido-detalhe.scss',
  templateUrl: './pedido-detalhe.html',
})
export class PedidoDetalhe {
  private rota = inject(ActivatedRoute);

  // Pega o número do pedido do endereço (/painel/pedidos/5 → 5) e acha o pedido
  private parametros = toSignal(this.rota.paramMap);
  pedido = computed(() => {
    const id = Number(this.parametros()?.get('id'));
    return PEDIDOS_EXEMPLO.find((p) => p.id === id);
  });

  // Situação e sinal "de mentirinha": mudam na tela, mas ainda não salvam.
  // No TCC 2, os botões chamam a API (PATCH /pedidos/{id}/situacao).
  // linkedSignal = um signal que recomeça do valor do pedido sempre que o pedido muda.
  situacao = linkedSignal(() => this.pedido()?.situacao ?? 'confirmado');
  sinalPago = linkedSignal(() => this.pedido()?.sinalPago ?? false);

  caminho = CAMINHO;

  total = computed(() => {
    const pedido = this.pedido();
    return pedido ? totalDoPedido(pedido) : 0;
  });

  /** A data do pedido como Date, pro DatePipe escrever "sexta-feira, 11 de dezembro" */
  data = computed(() => new Date(2026, 11, this.pedido()?.dia ?? 1));

  /** Link que abre a conversa no WhatsApp com o cliente */
  linkWhatsapp = computed(() => {
    const numero = (this.pedido()?.whatsapp ?? '').replace(/\D/g, ''); // só os números
    return `https://wa.me/55${numero}`;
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

  recebiOSinal() {
    // Regra da mãe: o pedido só é confirmado quando o sinal de 50% é pago
    this.sinalPago.set(true);
    this.situacao.set('confirmado');
  }

  avancar() {
    const proxima = this.proximaSituacao();
    if (proxima) this.situacao.set(proxima);
  }

  cancelar() {
    if (confirm('Cancelar este pedido? Ele não some: fica guardado como cancelado.')) {
      this.situacao.set('cancelado');
    }
  }

  nomeDaSituacao = nomeDaSituacao;
  corDaSituacao = corDaSituacao;
}
