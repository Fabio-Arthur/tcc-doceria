import { CurrencyPipe } from '@angular/common';
import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { CardapioDoPainel } from '../cardapio-do-painel';

@Component({
  selector: 'app-cardapio',
  imports: [CurrencyPipe],
  styleUrl: './cardapio.scss',
  templateUrl: './cardapio.html',
})
export class Cardapio {
  cardapio = inject(CardapioDoPainel);

  // Qual caixa está sendo editada na janela (uma por vez). null = janela fechada.
  editando = signal<string | null>(null);

  // O grupo que está na janela (ou undefined se for a caixa de docinhos e salgados)
  grupoAberto = computed(() => this.cardapio.grupos().find((grupo) => grupo.id === this.editando()));

  // A janela pop-up do HTML (<dialog #janela>). viewChild acha ela pela etiqueta #janela.
  janela = viewChild.required<ElementRef<HTMLDialogElement>>('janela');

  /** Abre a janela pra editar uma caixa; o fundo fica borrado */
  abrir(id: string) {
    this.editando.set(id);
    this.janela().nativeElement.showModal();
  }

  /** Fecha a janela (o (close) do HTML limpa o editando) */
  fechar() {
    this.janela().nativeElement.close();
  }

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
