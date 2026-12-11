import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// O componente principal: só tem o <router-outlet />, onde as telas aparecem.
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
