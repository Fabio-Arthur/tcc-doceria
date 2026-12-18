import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PRODUTOS_AVULSOS } from '../../dados/cardapio-exemplo';
import { Etapas } from '../etapas/etapas';
import { PedidoEmAndamento } from '../pedido-em-andamento';
import { Previa } from '../previa/previa';
import { ResumoFixo } from '../resumo-fixo/resumo-fixo';

type Categoria = 'Docinhos' | 'Salgados';

@Component({
  imports: [CurrencyPipe, Etapas, Previa, ResumoFixo, RouterLink],
  selector: 'app-extras',
  styleUrl: './extras.scss',
  templateUrl: './extras.html',
})
export class Extras {
  private router = inject(Router);
  pedido = inject(PedidoEmAndamento);

  categorias: Categoria[] = ['Docinhos', 'Salgados'];

  /** Qual aba está aberta: começa nos docinhos */
  aba = signal<Categoria>('Docinhos');

  // Restrição e observação ficam fechadas, a não ser que já tenham algo escrito
  mostrarObservacoes = signal(this.pedido.restricoes() !== '' || this.pedido.observacoes() !== '');

  produtosDa(categoria: Categoria) {
    return PRODUTOS_AVULSOS.filter((produto) => produto.categoria === categoria);
  }

  quantidadeDe(id: string): number {
    return this.pedido.quantidades()[id] ?? 0;
  }

  /** Quantos itens (de 25 em 25) já tem naquela aba: aparece na bolinha da aba */
  quantosNa(categoria: Categoria): number {
    return this.produtosDa(categoria).reduce((soma, produto) => soma + this.quantidadeDe(produto.id), 0);
  }

  /** Pega o texto digitado num campo */
  texto(evento: Event): string {
    return (evento.target as HTMLInputElement).value;
  }

  queroBoloTambem() {
    this.pedido.querBolo.set(true);
    this.router.navigate(['/pedido/bolo']);
  }
}
