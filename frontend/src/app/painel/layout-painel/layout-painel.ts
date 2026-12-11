import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// A "moldura" do painel: o menu fica sempre aqui, e o <router-outlet />
// troca só o miolo (dashboard, lista de pedidos, detalhe...).
@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-layout-painel',
  styleUrl: './layout-painel.scss',
  templateUrl: './layout-painel.html',
})
export class LayoutPainel {}
