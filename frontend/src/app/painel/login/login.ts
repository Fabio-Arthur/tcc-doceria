import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);

  erro = signal('');

  // Por enquanto é só o visual: qualquer e-mail e senha entram.
  // No TCC 2, isso manda pra API (POST /login), que confere a senha (guardada com hash)
  // e devolve um "crachá" (token JWT). Sem o crachá, o painel não abre.
  entrar(evento: Event, email: string, senha: string) {
    evento.preventDefault(); // não deixa a página recarregar
    if (!email.trim() || !senha) {
      this.erro.set('Preencha o e-mail e a senha.');
      return;
    }
    this.erro.set('');
    this.router.navigate(['/painel']);
  }
}
