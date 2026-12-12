import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PRODUTOS_AVULSOS } from '../../dados/cardapio-exemplo';
import { ProdutoAvulso } from '../../dados/modelos';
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
  /** Como aparece no botão: "Adicionar docinho" / "Adicionar salgadinho" */
  nomeNoBotao: Record<Categoria, string> = { Docinhos: 'docinho', Salgados: 'salgadinho' };

  // Qual lista de "escolha um" está aberta (ou nenhuma). Tudo aqui é opcional,
  // então a tela começa pequena: só a pergunta e os botões.
  aberta = signal<Categoria | null>(null);

  // Restrição e observação ficam fechadas, a não ser que já tenham algo escrito
  mostrarObservacoes = signal(this.pedido.restricoes() !== '' || this.pedido.observacoes() !== '');

  /** Os docinhos e salgados que já estão no pedido (os que têm quantidade) */
  adicionados = computed(() => PRODUTOS_AVULSOS.filter((produto) => this.quantidadeDe(produto.id) > 0));

  produtosDa(categoria: Categoria) {
    return PRODUTOS_AVULSOS.filter((produto) => produto.categoria === categoria);
  }

  quantidadeDe(id: string): number {
    return this.pedido.quantidades()[id] ?? 0;
  }

  /** Abre a lista; se já estava aberta, fecha */
  alternar(categoria: Categoria) {
    this.aberta.update((atual) => (atual === categoria ? null : categoria));
  }

  /** Escolheu na lista: entra 1 pacote (25) e a lista fecha */
  adicionar(produto: ProdutoAvulso) {
    this.pedido.mudarQuantidade(produto, 1);
    this.aberta.set(null);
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
