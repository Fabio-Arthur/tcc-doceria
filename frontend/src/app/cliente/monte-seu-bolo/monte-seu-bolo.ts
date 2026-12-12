import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DECORACOES, GRUPOS_DO_BOLO } from '../../dados/cardapio-exemplo';
import { GrupoDeOpcoes, Opcao } from '../../dados/modelos';
import { DesenhoDoBolo } from '../desenho-do-bolo/desenho-do-bolo';
import { Etapas } from '../etapas/etapas';
import { PedidoEmAndamento } from '../pedido-em-andamento';
import { Previa } from '../previa/previa';
import { ResumoFixo } from '../resumo-fixo/resumo-fixo';

@Component({
  imports: [CurrencyPipe, DesenhoDoBolo, Etapas, Previa, ResumoFixo],
  selector: 'app-monte-seu-bolo',
  styleUrl: './monte-seu-bolo.scss',
  templateUrl: './monte-seu-bolo.html',
})
export class MonteSeuBolo {
  private router = inject(Router);
  pedido = inject(PedidoEmAndamento);

  // As 6 caixinhas em volta do bolo: 3 de cada lado
  grupos = [...GRUPOS_DO_BOLO, DECORACOES];

  // Qual caixinha está aberta (as opções dela aparecem embaixo do bolo).
  // Começa na primeira que falta escolher.
  aberto = signal(this.grupos.find((grupo) => !this.pedido.escolhida(grupo))?.id ?? 'tamanho');
  grupoAberto = computed(() => this.grupos.find((grupo) => grupo.id === this.aberto())!);
  posicaoAberta = computed(() => this.grupos.indexOf(this.grupoAberto()) + 1);

  escolher(grupo: GrupoDeOpcoes, opcao: Opcao) {
    const primeiraVez = !this.pedido.escolhida(grupo);
    this.pedido.escolher(grupo, opcao);
    // Na primeira escolha, já abre a próxima caixinha: o bolo vai ganhando as partes
    const proximo = this.grupos[this.grupos.indexOf(grupo) + 1];
    if (primeiraVez && proximo) this.aberto.set(proximo.id);
  }

  /** Pega o texto digitado num campo */
  texto(evento: Event): string {
    return (evento.target as HTMLInputElement).value;
  }

  naoQueroBolo() {
    this.pedido.querBolo.set(false);
    this.router.navigate(['/pedido/extras']);
  }
}
