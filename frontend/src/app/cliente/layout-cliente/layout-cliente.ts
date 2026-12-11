import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

// A moldura das telas do cliente: cabeçalho em cima e a tela da vez embaixo.
@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-layout-cliente',
  styleUrl: './layout-cliente.scss',
  templateUrl: './layout-cliente.html',
})
export class LayoutCliente {}
