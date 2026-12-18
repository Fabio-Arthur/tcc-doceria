import { CurrencyPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DesenhoDoBolo } from '../desenho-do-bolo/desenho-do-bolo';
import { PedidoEmAndamento } from '../pedido-em-andamento';
import { Previa } from '../previa/previa';

// A barra grudada embaixo da tela: subtotal + botão de continuar.
@Component({
  imports: [CurrencyPipe, DesenhoDoBolo, Previa, RouterLink],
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
  /** A notinha com tudo o que foi escolhido (abre tocando no subtotal) */
  notinhaAberta = signal(false);

  botaoNoPc = input(true); // false = no PC o botão some (a tela já tem o seu, ex.: a gaveta do bolo)
}
