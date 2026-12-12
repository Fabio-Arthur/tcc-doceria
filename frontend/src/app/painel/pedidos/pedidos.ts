import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { corDaSituacao, nomeDaSituacao, paraData, SITUACOES, totalDoPedido } from '../../dados/modelos';
import { PedidosDoPainel } from '../pedidos-do-painel';
import { RolagemComFade } from '../rolagem-com-fade';

@Component({
  imports: [CurrencyPipe, DatePipe, RolagemComFade, RouterLink],
  selector: 'app-pedidos',
  styleUrl: './pedidos.scss',
  templateUrl: './pedidos.html',
})
export class Pedidos {
  private rota = inject(ActivatedRoute);
  private caderno = inject(PedidosDoPainel);

  situacoes = SITUACOES;

  // O filtro fica no endereço da página (ex.: /painel/pedidos?situacao=pronto).
  // Assim, dá pra mandar o link já filtrado, e o botão "voltar" do navegador funciona.
  // Sem filtro (null) = mostra todos. Clicar no filtro que já está ligado desliga ele.
  private parametros = toSignal(this.rota.queryParamMap);
  filtro = computed(() => this.parametros()?.get('situacao') ?? null);

  // O que a confeiteira digitou na busca
  busca = signal('');

  // A lista que aparece: filtra pela situação, depois pelo nome, e ordena por data e hora
  pedidosVisiveis = computed(() => {
    const texto = this.busca().trim().toLowerCase();
    return this.caderno
      .todos()
      .filter((p) => this.filtro() === null || p.situacao === this.filtro())
      .filter((p) => p.cliente.toLowerCase().includes(texto))
      .sort((a, b) => a.data.localeCompare(b.data) || a.hora.localeCompare(b.hora));
  });

  /** Quantos pedidos tem em cada situação (o numerinho nos botões do filtro) */
  quantos(situacao: string): number {
    return this.caderno.todos().filter((p) => p.situacao === situacao).length;
  }

  // Funções de apoio que o HTML usa
  total = totalDoPedido;
  nomeDaSituacao = nomeDaSituacao;
  corDaSituacao = corDaSituacao;
  paraData = paraData;
}
