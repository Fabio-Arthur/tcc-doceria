import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

/** O formato de um cartão de resumo (o "formulário em branco"). */
interface CartaoResumo {
  icone: string;
  titulo: string;
  valor: string;
  cor: string; // cor do quadradinho do ícone
}

/** Um pedido (versão simplificada, só pra mostrar no calendário). */
interface Pedido {
  dia: number;
  hora: string;
  cliente: string;
  resumo: string;
  entrega: boolean; // true = entrega, false = retirada
  valor: number;
  situacao: string;
}

/** Um quadradinho do calendário. dia = 0 quer dizer "quadradinho vazio". */
interface DiaCalendario {
  dia: number;
  quantidade: number; // quantos pedidos tem nesse dia
}

@Component({
  imports: [CurrencyPipe],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  // Por enquanto, números inventados. Depois vêm da API.
  cartoes: CartaoResumo[] = [
    { icone: '📦', titulo: 'Pedidos no mês', valor: '17', cor: 'var(--morango)' },
    { icone: '🚗', titulo: 'Entregas', valor: '9', cor: 'var(--menta)' },
    { icone: '🏠', titulo: 'Retiradas', valor: '8', cor: 'var(--baunilha-clara)' },
    { icone: '💰', titulo: 'A receber', valor: 'R$ 2.582,50', cor: 'var(--lilas)' },
  ];

  // Pedidos inventados de dezembro. Depois vêm da API (GET /pedidos).
  pedidos: Pedido[] = [
    { dia: 4, hora: '14:00', cliente: 'Maria Souza', resumo: 'Bolo 20 cm + 50 brigadeiros', entrega: true, valor: 280, situacao: 'Confirmado' },
    { dia: 5, hora: '10:00', cliente: 'João Lima', resumo: '100 coxinhas', entrega: false, valor: 90, situacao: 'Em produção' },
    { dia: 5, hora: '16:30', cliente: 'Carla Dias', resumo: 'Bolo 25 cm, decoração floral', entrega: true, valor: 240, situacao: 'Confirmado' },
    { dia: 6, hora: '09:00', cliente: 'Ana Prado', resumo: '20 bolos de pote', entrega: false, valor: 240, situacao: 'Pronto' },
    { dia: 6, hora: '15:00', cliente: 'Pedro Alves', resumo: 'Bolo 30 cm, tema infantil', entrega: true, valor: 320, situacao: 'Em produção' },
    { dia: 6, hora: '18:00', cliente: 'Lúcia Ramos', resumo: '200 docinhos sortidos', entrega: false, valor: 360, situacao: 'Confirmado' },
    { dia: 11, hora: '11:00', cliente: 'Bruno Costa', resumo: 'Bolo 20 cm de chocolate', entrega: false, valor: 180, situacao: 'Confirmado' },
    { dia: 12, hora: '14:00', cliente: 'Fernanda Luz', resumo: 'Bolo 35 cm de casamento', entrega: true, valor: 520, situacao: 'Confirmado' },
    { dia: 12, hora: '17:00', cliente: 'Rafa Melo', resumo: '50 empadinhas', entrega: false, valor: 60, situacao: 'Confirmado' },
    { dia: 13, hora: '10:30', cliente: 'Júlia Reis', resumo: 'Bolo 25 cm + 100 brigadeiros', entrega: true, valor: 420, situacao: 'Confirmado' },
    { dia: 19, hora: '15:00', cliente: 'Marcos Paz', resumo: 'Bolo 20 cm, recheio Nutella', entrega: false, valor: 215, situacao: 'Confirmado' },
    { dia: 20, hora: '13:00', cliente: 'Sofia Neri', resumo: 'Bolo 30 cm, decoração floral', entrega: true, valor: 360, situacao: 'Confirmado' },
    { dia: 20, hora: '16:00', cliente: 'Tiago Rocha', resumo: '100 coxinhas + 50 quibes', entrega: false, valor: 150, situacao: 'Confirmado' },
    { dia: 24, hora: '10:00', cliente: 'Helena Brito', resumo: 'Bolo 35 cm, tema Natal', entrega: true, valor: 480, situacao: 'Confirmado' },
    { dia: 24, hora: '12:00', cliente: 'Paulo Viana', resumo: '300 docinhos sortidos', entrega: false, valor: 540, situacao: 'Confirmado' },
    { dia: 24, hora: '15:30', cliente: 'Rita Gomes', resumo: 'Bolo 25 cm de baunilha', entrega: true, valor: 260, situacao: 'Confirmado' },
    { dia: 31, hora: '16:00', cliente: 'Diego Sá', resumo: 'Bolo 30 cm + salgados', entrega: true, valor: 450, situacao: 'Confirmado' },
  ];

  nomesDaSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  // signal = uma "caixinha" que avisa a tela quando o valor muda.
  // Guarda o dia que a confeiteira clicou (começa no dia 6).
  diaSelecionado = signal(6);

  // Os quadradinhos do mês. Calculado uma vez quando a tela abre.
  dias: DiaCalendario[] = this.montarDias(2026, 11); // mês 11 = dezembro (janeiro é 0!)

  // computed = calculado a partir de um signal. Quando diaSelecionado muda,
  // essa lista se refaz sozinha.
  pedidosDoDia = computed(() =>
    this.pedidos.filter((pedido) => pedido.dia === this.diaSelecionado()),
  );

  selecionar(dia: number) {
    this.diaSelecionado.set(dia);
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
