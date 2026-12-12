import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { paraData, paraTexto } from '../../dados/modelos';
import { PedidoEmAndamento } from '../pedido-em-andamento';

/** Um quadradinho do calendário: o número do dia e se dá pra escolher ele */
interface DiaDoMes {
  numero: number;
  texto: string; // '2026-12-24'
  livre: boolean;
}

/** O dia 1 do mês de uma data (o calendário sempre anda de mês em mês) */
function primeiroDoMes(data: Date): Date {
  return new Date(data.getFullYear(), data.getMonth(), 1);
}

// O calendário pra escolher o dia da entrega ou retirada.
// Dia antes da data mínima (hoje + antecedência) fica apagado e não dá pra clicar.
// No TCC 2, os dias lotados e as folgas da confeiteira também vão vir apagados (RF18).
@Component({
  selector: 'app-calendario',
  imports: [DatePipe],
  styleUrl: './calendario.scss',
  templateUrl: './calendario.html',
})
export class Calendario {
  pedido = inject(PedidoEmAndamento);

  /** A data mais cedo que dá pra escolher, ex.: '2026-12-14' (quem manda é a tela de revisão) */
  dataMinima = input.required<string>();

  letrasDaSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  /** O primeiro mês que tem dia livre (o da data mínima) */
  primeiroMes = computed(() => primeiroDoMes(paraData(this.dataMinima())));

  // O mês que está aparecendo. Começa no mês do dia já escolhido (se voltou pra tela)
  // ou no primeiro mês livre. linkedSignal = um signal que dá pra mudar (setas),
  // mas que recomeça sozinho se o valor de origem mudar.
  mes = linkedSignal(() => primeiroDoMes(paraData(this.pedido.data() || this.dataMinima())));

  /** Não deixa voltar pra antes do primeiro mês livre */
  podeVoltar = computed(() => this.mes() > this.primeiroMes());

  /** Os quadradinhos do mês: null = espaço vazio antes do dia 1 */
  dias = computed((): (DiaDoMes | null)[] => {
    const primeiro = this.mes();
    const ano = primeiro.getFullYear();
    const mes = primeiro.getMonth();
    const quantosDias = new Date(ano, mes + 1, 0).getDate(); // dia 0 do mês seguinte = último dia deste

    const lista: (DiaDoMes | null)[] = [];
    for (let i = 0; i < primeiro.getDay(); i++) lista.push(null); // getDay: 0 = domingo
    for (let numero = 1; numero <= quantosDias; numero++) {
      const texto = paraTexto(new Date(ano, mes, numero));
      lista.push({ numero, texto, livre: texto >= this.dataMinima() });
    }
    // Esconde as semanas do começo que já passaram inteiras (ocupam espaço à toa no celular).
    // Cada semana é uma fileira de 7 quadradinhos.
    while (lista.length >= 7 && lista.slice(0, 7).every((dia) => !dia?.livre)) lista.splice(0, 7);
    return lista;
  });

  /** A data escolhida como Date (pra mostrar "sábado, 19 de dezembro") */
  escolhida = computed(() => (this.pedido.data() ? paraData(this.pedido.data()) : null));

  mudarMes(passo: 1 | -1) {
    this.mes.update((atual) => new Date(atual.getFullYear(), atual.getMonth() + passo, 1));
  }

  escolher(dia: DiaDoMes) {
    this.pedido.data.set(dia.texto);
  }
}
