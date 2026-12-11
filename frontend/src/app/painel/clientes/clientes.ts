import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pedido, paraData, totalDoPedido } from '../../dados/modelos';
import { PedidosDoPainel } from '../pedidos-do-painel';

/** Um cliente, montado juntando os pedidos dele */
interface Cliente {
  nome: string;
  whatsapp: string;
  pedidos: Pedido[];
  totalGasto: number;
  ultimaData: string;
}

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-clientes',
  styleUrl: './clientes.scss',
  templateUrl: './clientes.html',
})
export class Clientes {
  private caderno = inject(PedidosDoPainel);

  busca = signal('');

  // Junta os pedidos pelo WhatsApp (o mesmo número = a mesma pessoa).
  // No TCC 2, isso vem pronto da tabela de clientes do banco.
  clientes = computed((): Cliente[] => {
    const porNumero = new Map<string, Cliente>();
    for (const pedido of this.caderno.todos()) {
      const chave = pedido.whatsapp.replace(/\D/g, '') || pedido.cliente;
      const cliente = porNumero.get(chave) ?? {
        nome: pedido.cliente,
        whatsapp: pedido.whatsapp,
        pedidos: [],
        totalGasto: 0,
        ultimaData: '',
      };
      cliente.pedidos.push(pedido);
      if (pedido.situacao !== 'cancelado') cliente.totalGasto += totalDoPedido(pedido);
      if (pedido.data > cliente.ultimaData) cliente.ultimaData = pedido.data;
      porNumero.set(chave, cliente);
    }
    return [...porNumero.values()].sort((a, b) => a.nome.localeCompare(b.nome));
  });

  visiveis = computed(() => {
    const texto = this.busca().trim().toLowerCase();
    return this.clientes().filter((c) => c.nome.toLowerCase().includes(texto) || c.whatsapp.includes(texto));
  });

  linkWhatsapp(numero: string): string {
    return `https://wa.me/55${numero.replace(/\D/g, '')}`;
  }

  paraData = paraData;
}
