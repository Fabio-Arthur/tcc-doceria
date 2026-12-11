import { Component, inject } from '@angular/core';
import { CardapioDoPainel } from '../cardapio-do-painel';

@Component({
  selector: 'app-cardapio',
  styleUrl: './cardapio.scss',
  templateUrl: './cardapio.html',
})
export class Cardapio {
  cardapio = inject(CardapioDoPainel);

  /** Pega o texto digitado num campo */
  texto(evento: Event): string {
    return (evento.target as HTMLInputElement).value;
  }

  numero(evento: Event): number {
    return Number(this.texto(evento)) || 0;
  }

  /** disponivel vazio (undefined) conta como "sim" */
  ativo(valor: boolean | undefined): boolean {
    return valor !== false;
  }
}
