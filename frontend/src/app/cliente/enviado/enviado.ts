import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Situacao, totalDoPedido } from '../../dados/modelos';
import { PedidosDoPainel } from '../../painel/pedidos-do-painel';
import { Etapas } from '../etapas/etapas';
import { PedidoEmAndamento } from '../pedido-em-andamento';

// A tela de acompanhar o pedido. Abre de dois jeitos:
// 1. logo depois de enviar (/pedido/enviado): mostra o pedido que ESTE navegador mandou;
// 2. pelo link que vai no WhatsApp (/acompanhar/21): mostra o pedido daquele número.
// No TCC 2 o link vai usar um código aleatório (ex.: /acompanhar/k7Fq2x), pra ninguém
// conseguir ver o pedido dos outros só trocando o número.
@Component({
  imports: [CurrencyPipe, DatePipe, Etapas, RouterLink],
  selector: 'app-enviado',
  styleUrl: './enviado.scss',
  templateUrl: './enviado.html',
})
export class Enviado {
  private router = inject(Router);
  private caderno = inject(PedidosDoPainel);
  pedido = inject(PedidoEmAndamento);

  /** O número que veio no link (/acompanhar/21), ou null se veio direto do envio */
  private idDoLink = Number(inject(ActivatedRoute).snapshot.paramMap.get('id')) || null;
  veioPeloLink = this.idDoLink !== null;

  /** O pedido que a tela mostra (atualiza sozinho quando a confeiteira muda no painel) */
  mostrado = computed(() => (this.idDoLink ? this.caderno.buscar(this.idDoLink) : this.pedido.pedidoEnviado()));

  /** O total do pedido (com o preço que ficou copiado nele) */
  total = computed(() => {
    const pedido = this.mostrado();
    return pedido ? totalDoPedido(pedido) : 0;
  });

  /** O link pra voltar nesta tela depois */
  link = computed(() => new URL(`acompanhar/${this.mostrado()?.id}`, globalThis.document?.baseURI).href); // funciona também com o site numa subpasta (GitHub Pages)

  /** Abre o WhatsApp pra pessoa mandar o link pra ela mesma (ou pra quem quiser) */
  linkDoWhatsapp = computed(
    () => `https://wa.me/?text=${encodeURIComponent(`Meu pedido CS-${this.mostrado()?.id} na LuAntunes Doceria: ${this.link()}`)}`,
  );

  /** O pedido já passou da etapa N? (2 = confeiteira aceitou, 3 = sinal pago) */
  passou(situacao: Situacao, etapa: 2 | 3): boolean {
    if (situacao === 'aguardando-confirmacao' || situacao === 'cancelado') return false;
    if (etapa === 2) return true; // aceitou: qualquer situação depois de "pra conferir"
    return situacao !== 'aguardando-sinal'; // sinal pago: confirmado em diante
  }

  fazerOutro() {
    this.pedido.limpar();
    this.router.navigate(['/']);
  }
}
