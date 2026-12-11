import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PedidoEmAndamento } from '../pedido-em-andamento';

// A "prévia do pedido": mostra cada escolha e quanto ela soma no preço.
@Component({
  imports: [CurrencyPipe],
  selector: 'app-previa',
  styleUrl: './previa.scss',
  templateUrl: './previa.html',
})
export class Previa {
  pedido = inject(PedidoEmAndamento);
}
