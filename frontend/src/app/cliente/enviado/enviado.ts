import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Situacao, totalDoPedido } from '../../dados/modelos';
import { Etapas } from '../etapas/etapas';
import { PedidoEmAndamento } from '../pedido-em-andamento';

@Component({
  imports: [CurrencyPipe, Etapas, RouterLink],
  selector: 'app-enviado',
  styleUrl: './enviado.scss',
  templateUrl: './enviado.html',
})
export class Enviado {
  private router = inject(Router);
  pedido = inject(PedidoEmAndamento);

  /** O total do pedido enviado (com o preço que ficou copiado nele) */
  total = computed(() => {
    const enviado = this.pedido.pedidoEnviado();
    return enviado ? totalDoPedido(enviado) : 0;
  });

  /** O pedido já passou da etapa N da trilha? (2 = confeiteira aceitou, 3 = sinal pago) */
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
