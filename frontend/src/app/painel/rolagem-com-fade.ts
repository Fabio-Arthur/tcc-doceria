import { afterNextRender, Directive, ElementRef, inject, OnDestroy, signal } from '@angular/core';

/**
 * Diretiva = um "adesivo" que a gente cola numa tag pra dar um poder a ela.
 * Este aqui: a lista rola por dentro e, enquanto tiver mais coisa embaixo,
 * ganha a classe "tem-mais" (que faz um degradê sumindo, avisando que dá pra rolar).
 * Uso: <div class="rolagem" appRolagemComFade> ... </div>
 */
@Directive({
  selector: '[appRolagemComFade]',
  host: {
    '(scroll)': 'conferir()',
    '(window:resize)': 'conferir()',
    '[class.tem-mais]': 'temMais()',
  },
})
export class RolagemComFade implements OnDestroy {
  private caixa: HTMLElement = inject(ElementRef).nativeElement;

  temMais = signal(false);

  // Se a lista mudar (trocou o filtro, chegou pedido novo), confere de novo
  private observador = new MutationObserver(() => this.conferir());

  constructor() {
    // Só dá pra medir depois que a tela foi desenhada
    afterNextRender(() => {
      this.observador.observe(this.caixa, { childList: true, subtree: true });
      this.conferir();
    });
  }

  /** Ainda tem coisa escondida embaixo? (o que aparece + o quanto já rolou < a altura de tudo) */
  conferir() {
    const { scrollTop, clientHeight, scrollHeight } = this.caixa;
    this.temMais.set(scrollTop + clientHeight < scrollHeight - 4);
  }

  /** Volta pro começo da lista (ex.: quando troca de dia) */
  voltarProTopo() {
    this.caixa.scrollTo({ top: 0 });
  }

  ngOnDestroy() {
    this.observador.disconnect();
  }
}
