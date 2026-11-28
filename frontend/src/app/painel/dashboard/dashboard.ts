import { Component } from '@angular/core';

/** O formato de um cartão de resumo (o "formulário em branco"). */
interface CartaoResumo {
  icone: string;
  titulo: string;
  valor: string;
  cor: string; // cor do quadradinho do ícone
}

@Component({
  imports: [],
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
}
