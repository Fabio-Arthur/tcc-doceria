import { Component, input } from '@angular/core';

/**
 * O mascote: um cupcake. Desenhado em SVG (vetor), então fica nítido em qualquer tamanho.
 * Uso: <app-mascote [tamanho]="160" />
 */
@Component({
  selector: 'app-mascote',
  templateUrl: './mascote.html',
  styleUrl: './mascote.scss',
})
export class Mascote {
  tamanho = input(140);
}
