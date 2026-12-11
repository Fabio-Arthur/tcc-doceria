import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DECORACOES, PRODUTOS_AVULSOS } from '../../dados/cardapio-exemplo';
import { DesenhoDoBolo } from '../desenho-do-bolo/desenho-do-bolo';
import { Etapas } from '../etapas/etapas';
import { PedidoEmAndamento } from '../pedido-em-andamento';
import { Previa } from '../previa/previa';
import { ResumoFixo } from '../resumo-fixo/resumo-fixo';

@Component({
  imports: [CurrencyPipe, DesenhoDoBolo, Etapas, Previa, ResumoFixo, RouterLink],
  selector: 'app-extras',
  styleUrl: './extras.scss',
  templateUrl: './extras.html',
})
export class Extras {
  private router = inject(Router);
  pedido = inject(PedidoEmAndamento);

  decoracoes = DECORACOES;
  produtos = PRODUTOS_AVULSOS;

  quantidadeDe(id: string): number {
    return this.pedido.quantidades()[id] ?? 0;
  }

  /** Pega o texto digitado num campo */
  texto(evento: Event): string {
    return (evento.target as HTMLInputElement).value;
  }

  queroBoloTambem() {
    this.pedido.querBolo.set(true);
    this.router.navigate(['/pedido/bolo']);
  }
}
