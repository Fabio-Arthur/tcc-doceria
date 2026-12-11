import { Component, input } from '@angular/core';

// As bolinhas "1 Bolo · 2 Decoração e extras · 3 Revisão" no topo das telas.
// input() = um valor que vem de FORA (quem usa o componente diz em qual etapa está).
@Component({
  selector: 'app-etapas',
  styleUrl: './etapas.scss',
  templateUrl: './etapas.html',
})
export class Etapas {
  atual = input.required<number>();
  // A etapa 4 (sinal) deixa claro que o pedido só começa depois de pagar a primeira parte
  nomes = ['Bolo', 'Decoração e extras', 'Revisão', 'Sinal'];
}
