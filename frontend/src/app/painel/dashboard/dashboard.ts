import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { corDaSituacao, nomeDaSituacao, paraData, paraTexto, totalDoPedido } from '../../dados/modelos';
import { Pedido } from '../../dados/modelos';
import { PedidosDoPainel } from '../pedidos-do-painel';
import { RolagemComFade } from '../rolagem-com-fade';

/** O formato de um cartão de resumo (o "formulário em branco"). */
interface CartaoResumo {
  icone: string; // nome do ícone do Phosphor
  titulo: string;
  valor: string;
  cor: string; // cor do quadradinho do ícone
  filtro: Record<string, string>; // filtro da lista de pedidos quando toca no cartão
}

/** Um quadradinho do calendário. data vazia ('') quer dizer "quadradinho vazio". */
interface DiaCalendario {
  data: string; // '2026-12-24'
  dia: number;
  quantidade: number; // quantos pedidos tem nesse dia
}

/** Uma linha do "o que produzir": ex.: 250 Brigadeiro */
interface ItemProducao {
  nome: string;
  quantidade: number;
}

@Component({
  imports: [CurrencyPipe, DatePipe, RolagemComFade, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private caderno = inject(PedidosDoPainel);

  nomesDaSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  hoje = paraTexto(new Date());

  // signal = uma "caixinha" que avisa a tela quando o valor muda.
  // O dia que a confeiteira clicou. null = nenhum: a lateral mostra os PRÓXIMOS pedidos.
  diaSelecionado = signal<string | null>(null);
  mesVisivel = signal(this.primeiroDiaDoMes(new Date())); // o mês que aparece no calendário

  // computed = calculado a partir de signals. Quando eles mudam, se refaz sozinho.
  private pedidosDoMes = computed(() => {
    const prefixo = paraTexto(this.mesVisivel()).slice(0, 7); // '2026-12'
    return this.caderno.naAgenda().filter((p) => p.data.startsWith(prefixo));
  });

  cartoes = computed((): CartaoResumo[] => {
    const pedidos = this.pedidosDoMes();
    const entregas = pedidos.filter((p) => p.entrega).length;
    const aguardando = pedidos.filter((p) => p.situacao === 'aguardando-sinal').length;

    // A receber: dos pedidos ainda não entregues, a metade que falta (ou tudo, se nem o sinal veio)
    const aReceber = pedidos
      .filter((p) => p.situacao !== 'entregue')
      .reduce((soma, p) => soma + (p.sinalPago ? totalDoPedido(p) / 2 : totalDoPedido(p)), 0);

    return [
      { icone: 'ph-package', titulo: 'Pedidos no mês', valor: String(pedidos.length), cor: 'var(--morango)', filtro: {} },
      { icone: 'ph-truck', titulo: 'Entregas', valor: String(entregas), cor: 'var(--menta)', filtro: {} },
      // Pedidos novos do site esperando a confeiteira aceitar (de qualquer mês: é o mais urgente)
      {
        icone: 'ph-bell-ringing',
        titulo: 'Pra conferir',
        valor: String(this.caderno.naAgenda().filter((p) => p.situacao === 'aguardando-confirmacao').length),
        cor: '#ffd3a8',
        filtro: { situacao: 'aguardando-confirmacao' },
      },
      {
        icone: 'ph-hourglass-medium',
        titulo: 'Aguardando sinal',
        valor: String(aguardando),
        cor: '#ffe8c2',
        filtro: { situacao: 'aguardando-sinal' },
      },
      {
        icone: 'ph-wallet',
        titulo: 'A receber',
        valor: aReceber.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
        cor: 'var(--lilas)',
        filtro: {},
      },
    ];
  });

  // Os quadradinhos do mês que está aparecendo
  dias = computed((): DiaCalendario[] => {
    const inicio = this.mesVisivel();
    const lista: DiaCalendario[] = [];

    // Em que dia da semana cai o dia 1? (0 = domingo). Antes dele, quadradinhos vazios.
    for (let i = 0; i < inicio.getDay(); i++) {
      lista.push({ data: '', dia: 0, quantidade: 0 });
    }

    // Quantos dias tem o mês? (o "dia 0" do mês seguinte é o último dia deste)
    const totalDeDias = new Date(inicio.getFullYear(), inicio.getMonth() + 1, 0).getDate();
    for (let dia = 1; dia <= totalDeDias; dia++) {
      const data = paraTexto(new Date(inicio.getFullYear(), inicio.getMonth(), dia));
      const quantidade = this.pedidosDoMes().filter((p) => p.data === data).length;
      lista.push({ data, dia, quantidade });
    }
    return lista;
  });

  /** Os próximos pedidos: de hoje em diante, que ainda não foram entregues, o mais perto primeiro */
  proximos = computed(() =>
    this.caderno
      .naAgenda()
      .filter((p) => p.data >= this.hoje && p.situacao !== 'entregue')
      .sort((a, b) => a.data.localeCompare(b.data) || a.hora.localeCompare(b.hora)),
  );

  /** O que aparece na lateral: os pedidos do dia clicado ou, se nenhum, os próximos */
  pedidosDaLateral = computed(() => {
    const dia = this.diaSelecionado();
    if (dia === null) return this.proximos();
    return this.caderno
      .naAgenda()
      .filter((p) => p.data === dia)
      .sort((a, b) => a.hora.localeCompare(b.hora));
  });

  // A lista da lateral (pra voltar pro topo quando troca de dia)
  private listaDaLateral = viewChild(RolagemComFade);

  /** Quando o pedido é: "Hoje · 09:00", "Amanhã · 15:00", "Sáb 19/12 · 16:00" */
  quando(pedido: Pedido): string {
    if (this.diaSelecionado() !== null) return pedido.hora; // dia escolhido: todos são do mesmo dia
    const amanha = paraTexto(new Date(Date.now() + 24 * 60 * 60 * 1000));
    if (pedido.data === this.hoje) return `Hoje · ${pedido.hora}`;
    if (pedido.data === amanha) return `Amanhã · ${pedido.hora}`;
    const data = paraData(pedido.data);
    const diaEMes = `${String(data.getDate()).padStart(2, '0')}/${String(data.getMonth() + 1).padStart(2, '0')}`;
    return `${this.nomesDaSemana[data.getDay()]} ${diaEMes} · ${pedido.hora}`;
  }

  // O que produzir nos próximos 7 dias (só pedidos com sinal pago e ainda não prontos).
  // Soma tudo com o mesmo nome: 3 pedidos de brigadeiro viram uma linha só.
  producao = computed((): ItemProducao[] => {
    const daquiA7Dias = paraTexto(new Date(Date.now() + 6 * 24 * 60 * 60 * 1000));
    const somas = new Map<string, number>();
    for (const pedido of this.caderno.naAgenda()) {
      const naSemana = pedido.data >= this.hoje && pedido.data <= daquiA7Dias;
      const paraFazer = pedido.situacao === 'confirmado' || pedido.situacao === 'em-producao';
      if (!naSemana || !paraFazer) continue;
      for (const item of pedido.itens) {
        const nome = item.nome.startsWith('Bolo ') ? 'Bolos' : item.nome;
        somas.set(nome, (somas.get(nome) ?? 0) + item.quantidade);
      }
    }
    return [...somas].map(([nome, quantidade]) => ({ nome, quantidade }));
  });

  // Funções de apoio que o HTML usa
  total = totalDoPedido;
  nomeDaSituacao = nomeDaSituacao;
  corDaSituacao = corDaSituacao;
  paraData = paraData;

  /** Clicou num dia: mostra os pedidos dele. Clicou de novo no mesmo: volta pros próximos. */
  selecionar(data: string) {
    this.diaSelecionado.update((atual) => (atual === data ? null : data));
    this.listaDaLateral()?.voltarProTopo();
  }

  /** Vai pro mês anterior (-1) ou pro próximo (+1) */
  mudarMes(quanto: number) {
    const atual = this.mesVisivel();
    this.mesVisivel.set(new Date(atual.getFullYear(), atual.getMonth() + quanto, 1));
  }

  voltarPraHoje() {
    this.mesVisivel.set(this.primeiroDiaDoMes(new Date()));
    this.diaSelecionado.set(null);
    this.listaDaLateral()?.voltarProTopo();
  }

  private primeiroDiaDoMes(data: Date): Date {
    return new Date(data.getFullYear(), data.getMonth(), 1);
  }
}
