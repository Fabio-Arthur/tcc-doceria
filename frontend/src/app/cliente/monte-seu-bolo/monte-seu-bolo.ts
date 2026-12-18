import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DECORACOES, GRUPOS_DO_BOLO } from '../../dados/cardapio-exemplo';
import { GrupoDeOpcoes, Opcao } from '../../dados/modelos';
import { DesenhoDoBolo } from '../desenho-do-bolo/desenho-do-bolo';
import { Etapas } from '../etapas/etapas';
import { PedidoEmAndamento } from '../pedido-em-andamento';
import { ResumoFixo } from '../resumo-fixo/resumo-fixo';

@Component({
  imports: [CurrencyPipe, DesenhoDoBolo, Etapas, ResumoFixo],
  selector: 'app-monte-seu-bolo',
  styleUrl: './monte-seu-bolo.scss',
  templateUrl: './monte-seu-bolo.html',
})
export class MonteSeuBolo {
  private router = inject(Router);
  pedido = inject(PedidoEmAndamento);

  // As 6 fichinhas embaixo do bolo
  grupos = [...GRUPOS_DO_BOLO, DECORACOES];

  // Qual fichinha está aberta. No celular as opções sobem numa gaveta (igual app de delivery);
  // no PC a gaveta fica sempre à mostra. Começa na primeira que falta escolher.
  aberto = signal(this.grupos.find((grupo) => !this.pedido.escolhida(grupo))?.id ?? 'tamanho');
  gavetaAberta = signal(false); // só faz diferença no celular
  grupoAberto = computed(() => this.grupos.find((grupo) => grupo.id === this.aberto())!);
  posicaoAberta = computed(() => this.grupos.indexOf(this.grupoAberto()) + 1);

  /** Quantas das 6 já foram escolhidas */
  feitas = computed(() => this.grupos.filter((grupo) => this.pedido.escolhida(grupo)).length);

  /**
   * A etapa da barrinha: acompanha o botão "Próximo" (apertou, a barra anda na hora).
   * Com tudo escolhido, fica cheia (6 de 6).
   */
  etapa = computed(() => (this.pedido.boloCompleto() && this.feitas() === this.grupos.length ? this.grupos.length : this.posicaoAberta()));

  /** O grupo depois do aberto (pro botão "Próximo"); no último, não tem */
  proximoGrupo = computed(() => this.grupos[this.posicaoAberta()]);

  /** O primeiro grupo que ainda falta escolher (ou nenhum) */
  faltando = computed(() => this.grupos.find((grupo) => !this.pedido.escolhida(grupo)));

  abrir(grupo: GrupoDeOpcoes) {
    this.aberto.set(grupo.id);
    this.gavetaAberta.set(true);
  }

  /** Escolher NÃO pula sozinho pro próximo: dá pra trocar e ver o desenho mudar à vontade */
  escolher(grupo: GrupoDeOpcoes, opcao: Opcao) {
    this.pedido.escolher(grupo, opcao);
  }

  /**
   * O botão da gaveta. Vai pro grupo seguinte; no último, vai pro que faltou;
   * se não falta nada, segue pros docinhos (um botão só, sem repetir o "Continuar" de baixo).
   */
  avancar() {
    const proximo = this.proximoGrupo() ?? this.faltando();
    if (proximo) {
      this.aberto.set(proximo.id);
    } else {
      this.gavetaAberta.set(false);
      this.router.navigate(['/pedido/extras']);
    }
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
