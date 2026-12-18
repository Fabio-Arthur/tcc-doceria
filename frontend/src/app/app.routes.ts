import { Routes } from '@angular/router';
import { Enviado } from './cliente/enviado/enviado';
import { Extras } from './cliente/extras/extras';
import { Inicio } from './cliente/inicio/inicio';
import { LayoutCliente } from './cliente/layout-cliente/layout-cliente';
import { MonteSeuBolo } from './cliente/monte-seu-bolo/monte-seu-bolo';
import { Revisao } from './cliente/revisao/revisao';
import { Cardapio } from './painel/cardapio/cardapio';
import { Clientes } from './painel/clientes/clientes';
import { Dashboard } from './painel/dashboard/dashboard';
import { LayoutPainel } from './painel/layout-painel/layout-painel';
import { Login } from './painel/login/login';
import { NovoPedido } from './painel/novo-pedido/novo-pedido';
import { PedidoDetalhe } from './painel/pedido-detalhe/pedido-detalhe';
import { Pedidos } from './painel/pedidos/pedidos';

// O "mapa" do site: cada endereço abre uma tela.
// children = telas que aparecem DENTRO da moldura (no <router-outlet /> dela).
export const routes: Routes = [
  // Cliente (sem login): entra pelo link do Instagram
  {
    path: '',
    component: LayoutCliente,
    children: [
      { path: '', component: Inicio, title: 'LuAntunes Doceria' },
      { path: 'pedido/bolo', component: MonteSeuBolo, title: 'Monte seu bolo · LuAntunes Doceria' },
      { path: 'pedido/extras', component: Extras, title: 'Docinhos e detalhes · LuAntunes Doceria' },
      { path: 'pedido/revisao', component: Revisao, title: 'Revisão · LuAntunes Doceria' },
      { path: 'pedido/enviado', component: Enviado, title: 'Pedido enviado · LuAntunes Doceria' },
      // O link que o cliente guarda no WhatsApp pra acompanhar o pedido
      { path: 'acompanhar/:id', component: Enviado, title: 'Acompanhar pedido · LuAntunes Doceria' },
    ],
  },

  // Confeiteira
  { path: 'login', component: Login, title: 'Entrar · Painel da confeiteira' },
  {
    path: 'painel',
    component: LayoutPainel,
    // No TCC 2 entra aqui um "porteiro" (guard) que só deixa passar quem fez login
    children: [
      { path: '', component: Dashboard, title: 'Agenda · Painel da confeiteira' },
      { path: 'novo-pedido', component: NovoPedido, title: 'Novo pedido · Painel da confeiteira' },
      { path: 'pedidos', component: Pedidos, title: 'Pedidos · Painel da confeiteira' },
      { path: 'pedidos/:id', component: PedidoDetalhe, title: 'Pedido · Painel da confeiteira' },
      { path: 'cardapio', component: Cardapio, title: 'Cardápio · Painel da confeiteira' },
      { path: 'clientes', component: Clientes, title: 'Clientes · Painel da confeiteira' },
    ],
  },

  // Endereço que não existe: volta pro início
  { path: '**', redirectTo: '' },
];
