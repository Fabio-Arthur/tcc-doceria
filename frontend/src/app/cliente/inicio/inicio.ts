import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { GRUPOS_DO_BOLO, PRODUTOS_AVULSOS } from '../../dados/cardapio-exemplo';
import { PedidoEmAndamento } from '../pedido-em-andamento';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-inicio',
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio {
  private router = inject(Router);
  private pedido = inject(PedidoEmAndamento);

  // O bolo mais barato (o menor tamanho), pro "a partir de R$ 90"
  precoMinimoBolo = Math.min(...GRUPOS_DO_BOLO[0].opcoes.map((o) => o.preco));

  categorias = ['Docinhos', 'Salgados', 'Outros'] as const;
  produtosDa(categoria: string) {
    return PRODUTOS_AVULSOS.filter((p) => p.categoria === categoria);
  }

  montarBolo() {
    this.pedido.querBolo.set(true);
    this.router.navigate(['/pedido/bolo']);
  }

  soDocinhosESalgados() {
    this.pedido.querBolo.set(false);
    this.router.navigate(['/pedido/extras']);
  }
}
