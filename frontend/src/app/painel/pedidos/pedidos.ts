import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { corDaSituacao, nomeDaSituacao, SITUACOES, totalDoPedido } from '../../dados/modelos';
import { PEDIDOS_EXEMPLO } from '../../dados/pedidos-exemplo';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-pedidos',
  styleUrl: './pedidos.scss',
  templateUrl: './pedidos.html',
})
export class Pedidos {
  private rota = inject(ActivatedRoute);

  situacoes = SITUACOES;

  // O filtro fica no endereço da página (ex.: /painel/pedidos?situacao=pronto).
  // Assim, dá pra mandar o link já filtrado, e o botão "voltar" do navegador funciona.
  private parametros = toSignal(this.rota.queryParamMap);
  filtro = computed(() => this.parametros()?.get('situacao') ?? 'todos');

  // O que a confeiteira digitou na busca
  busca = signal('');

  // A lista que aparece: filtra pela situação, depois pelo nome, e ordena por data e hora
  pedidosVisiveis = computed(() => {
    const texto = this.busca().trim().toLowerCase();
    return PEDIDOS_EXEMPLO
      .filter((p) => this.filtro() === 'todos' || p.situacao === this.filtro())
      .filter((p) => p.cliente.toLowerCase().includes(texto))
      .sort((a, b) => a.dia - b.dia || a.hora.localeCompare(b.hora));
  });

  /** Quantos pedidos tem em cada situação (o numerinho nos botões do filtro) */
  quantos(situacao: string): number {
    if (situacao === 'todos') return PEDIDOS_EXEMPLO.length;
    return PEDIDOS_EXEMPLO.filter((p) => p.situacao === situacao).length;
  }

  // Funções de apoio que o HTML usa
  total = totalDoPedido;
  nomeDaSituacao = nomeDaSituacao;
  corDaSituacao = corDaSituacao;
}
