import { Pedido } from './modelos';

// Pedidos INVENTADOS de dezembro/2026 (nomes, telefones e endereços fictícios).
// Ficam aqui num lugar só pra todas as telas do painel usarem os mesmos.
// No TCC 2, isso some e os pedidos vêm da API (GET /pedidos).

export const PEDIDOS_EXEMPLO: Pedido[] = [
  {
    id: 1, data: '2026-12-04', hora: '14:00', cliente: 'Maria Souza', whatsapp: '(47) 99999-0101',
    entrega: true, endereco: 'Rua das Flores, 120 - Centro',
    itens: [
      { nome: 'Bolo 20 cm', detalhes: ['Redondo', 'Massa: chocolate', 'Recheio: brigadeiro', 'Cobertura: chantininho'], quantidade: 1, precoUnitario: 140 },
      { nome: 'Brigadeiro', detalhes: [], quantidade: 50, precoUnitario: 2.8 },
    ],
    tema: 'Aniversário de 30 anos', observacoes: 'Escrever "Parabéns, Lu!" no topo.',
    sinalPago: true, situacao: 'entregue',
  },
  {
    id: 2, data: '2026-12-05', hora: '10:00', cliente: 'João Lima', whatsapp: '(47) 99999-0102',
    entrega: false, endereco: '',
    itens: [{ nome: 'Coxinha', detalhes: [], quantidade: 100, precoUnitario: 0.9 }],
    tema: '', observacoes: '', sinalPago: true, situacao: 'entregue',
  },
  {
    id: 3, data: '2026-12-05', hora: '16:30', cliente: 'Carla Dias', whatsapp: '(47) 99999-0103',
    entrega: true, endereco: 'Rua XV de Novembro, 455 - apto 32',
    itens: [
      { nome: 'Bolo 25 cm', detalhes: ['Redondo', 'Massa: baunilha', 'Recheio: ninho com morango', 'Cobertura: chantininho', 'Decoração floral'], quantidade: 1, precoUnitario: 240 },
    ],
    tema: '', observacoes: 'Flores em tons de rosa.', sinalPago: true, situacao: 'entregue',
  },
  {
    id: 4, data: '2026-12-11', hora: '09:00', cliente: 'Ana Prado', whatsapp: '(47) 99999-0104',
    entrega: false, endereco: '',
    itens: [{ nome: 'Empadinha', detalhes: ['Frango'], quantidade: 200, precoUnitario: 1.2 }],
    tema: '', observacoes: '', sinalPago: true, situacao: 'pronto',
  },
  {
    id: 5, data: '2026-12-11', hora: '15:00', cliente: 'Pedro Alves', whatsapp: '(47) 99999-0105',
    entrega: true, endereco: 'Rua Itajaí, 88 - Vila Nova',
    itens: [
      { nome: 'Bolo 30 cm', detalhes: ['Retangular', 'Massa: chocolate', 'Recheio: brigadeiro', 'Cobertura: pasta americana', 'Tema personalizado'], quantidade: 1, precoUnitario: 320 },
    ],
    tema: 'Infantil: dinossauros', observacoes: 'Criança faz 5 anos.', sinalPago: true, situacao: 'em-producao',
  },
  {
    id: 6, data: '2026-12-11', hora: '18:00', cliente: 'Lúcia Ramos', whatsapp: '(47) 99999-0106',
    entrega: false, endereco: '',
    itens: [
      { nome: 'Brigadeiro', detalhes: [], quantidade: 100, precoUnitario: 1.8 },
      { nome: 'Beijinho', detalhes: [], quantidade: 100, precoUnitario: 1.8 },
    ],
    tema: '', observacoes: 'Forminhas douradas.', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 7, data: '2026-12-12', hora: '11:00', cliente: 'Bruno Costa', whatsapp: '(47) 99999-0107',
    entrega: false, endereco: '',
    itens: [
      { nome: 'Bolo 20 cm', detalhes: ['Redondo', 'Massa: chocolate', 'Recheio: brigadeiro', 'Cobertura: ganache'], quantidade: 1, precoUnitario: 180 },
    ],
    tema: '', observacoes: '', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 8, data: '2026-12-12', hora: '14:00', cliente: 'Fernanda Luz', whatsapp: '(47) 99999-0108',
    entrega: true, endereco: 'Rua das Palmeiras, 300 - Salão de festas',
    itens: [
      { nome: 'Bolo 35 cm', detalhes: ['Redondo', 'Massa: baunilha', 'Recheio: doce de leite', 'Cobertura: pasta americana', 'Decoração floral'], quantidade: 1, precoUnitario: 520 },
    ],
    tema: 'Casamento', observacoes: 'Entregar até 13h30, a festa começa às 15h.', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 9, data: '2026-12-12', hora: '17:00', cliente: 'Rafa Melo', whatsapp: '(47) 99999-0109',
    entrega: false, endereco: '',
    itens: [{ nome: 'Empadinha', detalhes: [], quantidade: 50, precoUnitario: 1.2 }],
    tema: '', observacoes: '', sinalPago: false, situacao: 'aguardando-sinal',
  },
  {
    id: 10, data: '2026-12-13', hora: '10:30', cliente: 'Júlia Reis', whatsapp: '(47) 99999-0110',
    entrega: true, endereco: 'Rua Blumenau, 1500 - casa 2',
    itens: [
      { nome: 'Bolo 25 cm', detalhes: ['Quadrado', 'Massa: red velvet', 'Recheio: cream cheese', 'Cobertura: chantininho'], quantidade: 1, precoUnitario: 240 },
      { nome: 'Brigadeiro', detalhes: [], quantidade: 100, precoUnitario: 1.8 },
    ],
    tema: '', observacoes: '', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 11, data: '2026-12-19', hora: '15:00', cliente: 'Marcos Paz', whatsapp: '(47) 99999-0111',
    entrega: false, endereco: '',
    itens: [
      { nome: 'Bolo 20 cm', detalhes: ['Redondo', 'Massa: chocolate', 'Recheio: Nutella', 'Cobertura: ganache'], quantidade: 1, precoUnitario: 215 },
    ],
    tema: '', observacoes: '', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 12, data: '2026-12-20', hora: '13:00', cliente: 'Sofia Neri', whatsapp: '(47) 99999-0112',
    entrega: true, endereco: 'Rua Amazonas, 77 - Garcia',
    itens: [
      { nome: 'Bolo 30 cm', detalhes: ['Redondo', 'Massa: baunilha', 'Recheio: ninho com morango', 'Cobertura: chantininho', 'Decoração floral'], quantidade: 1, precoUnitario: 360 },
    ],
    tema: 'Chá de bebê', observacoes: 'Tons de verde.', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 13, data: '2026-12-20', hora: '16:00', cliente: 'Tiago Rocha', whatsapp: '(47) 99999-0113',
    entrega: false, endereco: '',
    itens: [
      { nome: 'Coxinha', detalhes: [], quantidade: 100, precoUnitario: 0.9 },
      { nome: 'Quibe', detalhes: [], quantidade: 50, precoUnitario: 1.2 },
    ],
    tema: '', observacoes: '', sinalPago: false, situacao: 'aguardando-sinal',
  },
  {
    id: 14, data: '2026-12-24', hora: '10:00', cliente: 'Helena Brito', whatsapp: '(47) 99999-0114',
    entrega: true, endereco: 'Rua São Paulo, 980 - Victor Konder',
    itens: [
      { nome: 'Bolo 35 cm', detalhes: ['Redondo', 'Massa: chocolate', 'Recheio: brigadeiro', 'Cobertura: pasta americana', 'Tema personalizado'], quantidade: 1, precoUnitario: 480 },
    ],
    tema: 'Natal', observacoes: 'Papai Noel no topo.', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 15, data: '2026-12-24', hora: '12:00', cliente: 'Paulo Viana', whatsapp: '(47) 99999-0115',
    entrega: false, endereco: '',
    itens: [
      { nome: 'Brigadeiro', detalhes: [], quantidade: 150, precoUnitario: 1.8 },
      { nome: 'Beijinho', detalhes: [], quantidade: 150, precoUnitario: 1.8 },
    ],
    tema: 'Natal', observacoes: '', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 16, data: '2026-12-24', hora: '15:30', cliente: 'Rita Gomes', whatsapp: '(47) 99999-0116',
    entrega: true, endereco: 'Rua Hermann Hering, 200',
    itens: [
      { nome: 'Bolo 25 cm', detalhes: ['Redondo', 'Massa: baunilha', 'Recheio: doce de leite', 'Cobertura: chantininho'], quantidade: 1, precoUnitario: 260 },
    ],
    tema: '', observacoes: '', sinalPago: false, situacao: 'aguardando-sinal',
  },
  {
    id: 17, data: '2026-12-31', hora: '16:00', cliente: 'Diego Sá', whatsapp: '(47) 99999-0117',
    entrega: true, endereco: 'Rua Marechal Floriano, 45',
    itens: [
      { nome: 'Bolo 30 cm', detalhes: ['Retangular', 'Massa: chocolate', 'Recheio: brigadeiro', 'Cobertura: ganache'], quantidade: 1, precoUnitario: 330 },
      { nome: 'Coxinha', detalhes: [], quantidade: 100, precoUnitario: 0.9 },
      { nome: 'Quibe', detalhes: [], quantidade: 25, precoUnitario: 1.2 },
    ],
    tema: 'Réveillon', observacoes: '', sinalPago: true, situacao: 'confirmado',
  },
  {
    id: 18, data: '2026-12-18', hora: '14:00', cliente: 'Camila Torres', whatsapp: '(47) 99999-0118',
    entrega: false, endereco: '',
    itens: [
      { nome: 'Bolo 15 cm', detalhes: ['Redondo', 'Massa: cenoura', 'Recheio: brigadeiro', 'Cobertura: ganache'], quantidade: 1, precoUnitario: 110 },
    ],
    tema: '', observacoes: 'Cliente desistiu.', sinalPago: false, situacao: 'cancelado',
  },
  // Pedidos que acabaram de chegar pelo site: a confeiteira ainda precisa aceitar
  {
    id: 19, data: '2026-12-22', hora: '15:00', cliente: 'Paula Nunes', whatsapp: '(47) 99999-0119',
    entrega: false, endereco: '',
    itens: [
      { nome: 'Bolo 20 cm', detalhes: ['Quadrado', 'Massa: red velvet', 'Recheio: ninho com morango', 'Cobertura: sem cobertura', 'Decoração floral'], quantidade: 1, precoUnitario: 205 },
    ],
    tema: '', observacoes: 'Frase no bolo: "Feliz Natal, vó!"', sinalPago: false, situacao: 'aguardando-confirmacao',
  },
  {
    id: 20, data: '2026-12-27', hora: '10:00', cliente: 'Marcos Lopes', whatsapp: '(47) 99999-0120',
    entrega: true, endereco: 'Rua Itajaí, 88 - Vila Nova',
    itens: [
      { nome: 'Mini hambúrguer', detalhes: [], quantidade: 50, precoUnitario: 2.5 },
      { nome: 'Coxinha', detalhes: [], quantidade: 100, precoUnitario: 0.9 },
    ],
    tema: '', observacoes: '', sinalPago: false, situacao: 'aguardando-confirmacao',
  },
];
