import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { corDaSituacao, nomeDaSituacao, Pedido, totalDoPedido } from '../../dados/modelos';
import { PEDIDOS_EXEMPLO } from '../../dados/pedidos-exemplo';

/** O formato de um cartão de resumo (o "formulário em branco"). */
interface CartaoResumo {
  icone: string;
  titulo: string;
  valor: string;
  cor: string; // cor do quadradinho do ícone
}

/** Um quadradinho do calendário. dia = 0 quer dizer "quadradinho vazio". */
interface DiaCalendario {
  dia: number;
  quantidade: number; // quantos pedidos tem nesse dia
}

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  // Pedidos de exemplo, menos os cancelados (esses não entram na agenda).
  // No TCC 2 vêm da API (GET /pedidos).
  pedidos: Pedido[] = PEDIDOS_EXEMPLO.filter((pedido) => pedido.situacao !== 'cancelado');

  // Os cartões agora são CALCULADOS a partir dos pedidos, não digitados na mão.
  cartoes: CartaoResumo[] = this.montarCartoes();

  nomesDaSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  // signal = uma "caixinha" que avisa a tela quando o valor muda.
  // Guarda o dia que a confeiteira clicou (começa no dia 11).
  diaSelecionado = signal(11);

  // Os quadradinhos do mês. Calculado uma vez quando a tela abre.
  dias: DiaCalendario[] = this.montarDias(2026, 11); // mês 11 = dezembro (janeiro é 0!)

  // computed = calculado a partir de um signal. Quando diaSelecionado muda,
  // essa lista se refaz sozinha.
  pedidosDoDia = computed(() =>
    this.pedidos
      .filter((pedido) => pedido.dia === this.diaSelecionado())
      .sort((a, b) => a.hora.localeCompare(b.hora)),
  );

  // Funções de apoio que o HTML usa
  total = totalDoPedido;
  nomeDaSituacao = nomeDaSituacao;
  corDaSituacao = corDaSituacao;

  selecionar(dia: number) {
    this.diaSelecionado.set(dia);
  }

  private montarCartoes(): CartaoResumo[] {
    const entregas = this.pedidos.filter((p) => p.entrega).length;
    const aguardando = this.pedidos.filter((p) => p.situacao === 'aguardando-sinal').length;

    // A receber: dos pedidos ainda não entregues, a metade que falta (ou tudo, se nem o sinal veio)
    const aReceber = this.pedidos
      .filter((p) => p.situacao !== 'entregue')
      .reduce((soma, p) => soma + (p.sinalPago ? totalDoPedido(p) / 2 : totalDoPedido(p)), 0);

    return [
      { icone: '📦', titulo: 'Pedidos no mês', valor: String(this.pedidos.length), cor: 'var(--morango)' },
      { icone: '🚗', titulo: 'Entregas', valor: String(entregas), cor: 'var(--menta)' },
      { icone: '🏠', titulo: 'Retiradas', valor: String(this.pedidos.length - entregas), cor: 'var(--baunilha-clara)' },
      { icone: '⏳', titulo: 'Aguardando sinal', valor: String(aguardando), cor: '#ffe8c2' },
      {
        icone: '💰',
        titulo: 'A receber',
        valor: aReceber.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
        cor: 'var(--lilas)',
      },
    ];
  }

  private montarDias(ano: number, mes: number): DiaCalendario[] {
    const lista: DiaCalendario[] = [];

    // Em que dia da semana cai o dia 1? (0 = domingo). Antes dele, quadradinhos vazios.
    const diaDaSemanaDoDia1 = new Date(ano, mes, 1).getDay();
    for (let i = 0; i < diaDaSemanaDoDia1; i++) {
      lista.push({ dia: 0, quantidade: 0 });
    }

    // Quantos dias tem o mês? (o "dia 0" do mês seguinte é o último dia deste)
    const totalDeDias = new Date(ano, mes + 1, 0).getDate();
    for (let dia = 1; dia <= totalDeDias; dia++) {
      const quantidade = this.pedidos.filter((pedido) => pedido.dia === dia).length;
      lista.push({ dia, quantidade });
    }

    return lista;
  }
}
