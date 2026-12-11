import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { corDaSituacao, nomeDaSituacao, paraData, paraTexto, totalDoPedido } from '../../dados/modelos';
import { PedidosDoPainel } from '../pedidos-do-painel';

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
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private caderno = inject(PedidosDoPainel);

  nomesDaSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  hoje = paraTexto(new Date());

  // signal = uma "caixinha" que avisa a tela quando o valor muda.
  diaSelecionado = signal(this.hoje); // o dia que a confeiteira clicou (começa em hoje)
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
      { icone: 'ph-storefront', titulo: 'Retiradas', valor: String(pedidos.length - entregas), cor: 'var(--baunilha-clara)', filtro: {} },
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

  pedidosDoDia = computed(() =>
    this.caderno
      .naAgenda()
      .filter((p) => p.data === this.diaSelecionado())
      .sort((a, b) => a.hora.localeCompare(b.hora)),
  );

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
        const nome = item.nome.startsWith('Bolo ') && item.nome !== 'Bolo de pote' ? 'Bolos' : item.nome;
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

  selecionar(data: string) {
    this.diaSelecionado.set(data);
  }

  /** Vai pro mês anterior (-1) ou pro próximo (+1) */
  mudarMes(quanto: number) {
    const atual = this.mesVisivel();
    this.mesVisivel.set(new Date(atual.getFullYear(), atual.getMonth() + quanto, 1));
  }

  voltarPraHoje() {
    this.mesVisivel.set(this.primeiroDiaDoMes(new Date()));
    this.diaSelecionado.set(this.hoje);
  }

  private primeiroDiaDoMes(data: Date): Date {
    return new Date(data.getFullYear(), data.getMonth(), 1);
  }
}
