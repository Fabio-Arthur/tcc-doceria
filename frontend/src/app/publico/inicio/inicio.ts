import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Mascote } from '../../compartilhado/mascote/mascote';
import { CATEGORIAS, Categoria, PRODUTOS_EXEMPLO } from '../dados/cardapio';

/**
 * Tela inicial do cliente (abre pelo link do Instagram): apresentação, como funciona e cardápio.
 *
 * Signals: `categoria` guarda a aba escolhida; `produtosDaCategoria` é recalculado sozinho
 * sempre que `categoria` muda (computed). Na tela, lê-se chamando como função: categoria().
 */
@Component({
  selector: 'app-inicio',
  imports: [Mascote, CurrencyPipe],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  readonly categorias = CATEGORIAS;
  readonly categoria = signal<Categoria>('bolo');

  readonly produtosDaCategoria = computed(() =>
    PRODUTOS_EXEMPLO.filter((p) => p.categoria === this.categoria()),
  );

  readonly passos = [
    { emoji: '🎨', titulo: 'Monte', texto: 'Escolha o bolo, os docinhos e os salgados.' },
    { emoji: '💬', titulo: 'Combine', texto: 'A gente confirma o valor e a data com você.' },
    { emoji: '🎉', titulo: 'Aproveite', texto: 'Retire ou receba no dia da festa.' },
  ];
}
