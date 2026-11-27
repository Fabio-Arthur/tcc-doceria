import { Routes } from '@angular/router';

/**
 * Mapa de telas: endereço → componente.
 * Lado do cliente (sem login) fica na raiz; o painel da confeiteira vai em /painel (com guarda de login).
 */
export const routes: Routes = [
  {
    path: '',
    title: 'Confeite-se · doces feitos em casa',
    loadComponent: () => import('./publico/inicio/inicio').then((m) => m.Inicio),
  },
  // Próximas: 'montar-bolo', 'pedido/:codigo', 'painel', 'painel/login'...
  { path: '**', redirectTo: '' },
];
