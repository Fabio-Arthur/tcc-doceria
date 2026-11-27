import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Casca do app: só mostra a tela da rota atual (veja app.routes.ts). */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
export class App {}
