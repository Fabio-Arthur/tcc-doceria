import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Etapas } from '../etapas/etapas';
import { PedidoEmAndamento } from '../pedido-em-andamento';

@Component({
  imports: [CurrencyPipe, Etapas, RouterLink],
  selector: 'app-enviado',
  styleUrl: './enviado.scss',
  templateUrl: './enviado.html',
})
export class Enviado {
  private router = inject(Router);
  pedido = inject(PedidoEmAndamento);

  fazerOutro() {
    this.pedido.limpar();
    this.router.navigate(['/']);
  }
}
