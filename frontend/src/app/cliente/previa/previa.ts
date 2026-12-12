import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { DesenhoDoBolo } from '../desenho-do-bolo/desenho-do-bolo';
import { PedidoEmAndamento } from '../pedido-em-andamento';

// A "prévia do pedido": mostra cada escolha e quanto ela soma no preço.
@Component({
  imports: [CurrencyPipe, DesenhoDoBolo],
  selector: 'app-previa',
  styleUrl: './previa.scss',
  templateUrl: './previa.html',
})
export class Previa {
  pedido = inject(PedidoEmAndamento);
  comDesenho = input(true); // na tela do bolo, o desenho já está no meio da bancada
}
