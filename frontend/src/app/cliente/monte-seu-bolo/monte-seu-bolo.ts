import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { GRUPOS_DO_BOLO } from '../../dados/cardapio-exemplo';
import { DesenhoDoBolo } from '../desenho-do-bolo/desenho-do-bolo';
import { Etapas } from '../etapas/etapas';
import { PedidoEmAndamento } from '../pedido-em-andamento';
import { Previa } from '../previa/previa';
import { ResumoFixo } from '../resumo-fixo/resumo-fixo';

@Component({
  imports: [CurrencyPipe, DesenhoDoBolo, Etapas, Previa, ResumoFixo],
  selector: 'app-monte-seu-bolo',
  templateUrl: './monte-seu-bolo.html',
})
export class MonteSeuBolo {
  private router = inject(Router);
  pedido = inject(PedidoEmAndamento);

  grupos = GRUPOS_DO_BOLO;

  naoQueroBolo() {
    this.pedido.querBolo.set(false);
    this.router.navigate(['/pedido/extras']);
  }
}
