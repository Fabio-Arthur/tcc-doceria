import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DesenhoDoBolo } from '../desenho-do-bolo/desenho-do-bolo';
import { PedidoEmAndamento } from '../pedido-em-andamento';

// A barra grudada embaixo da tela: subtotal + botão de continuar.
@Component({
  imports: [CurrencyPipe, DesenhoDoBolo, RouterLink],
  selector: 'app-resumo-fixo',
  styleUrl: './resumo-fixo.scss',
  templateUrl: './resumo-fixo.html',
})
export class ResumoFixo {
  pedido = inject(PedidoEmAndamento);

  textoBotao = input('Continuar');
  proximo = input.required<string>(); // pra qual tela o botão leva
  podeAvancar = input(true);
  dica = input(''); // aparece quando ainda não dá pra avançar
}
