import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PRODUTOS_AVULSOS } from '../../dados/cardapio-exemplo';
import { paraTexto } from '../../dados/modelos';
import { mascaraDeTelefone } from '../../dados/telefone';
import { PedidosDoPainel } from '../pedidos-do-painel';

/** Uma linha de item enquanto a confeiteira está digitando */
interface ItemDigitado {
  nome: string;
  detalhes: string; // ex.: "Massa chocolate, recheio brigadeiro"
  quantidade: number;
  preco: number; // preço de UMA unidade
}

// Tela pra anotar um pedido que chegou pelo WhatsApp ou telefone.
@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-novo-pedido',
  styleUrl: './novo-pedido.scss',
  templateUrl: './novo-pedido.html',
})
export class NovoPedido {
  private caderno = inject(PedidosDoPainel);
  private router = inject(Router);

  // Botões rápidos: itens do cardápio que já vêm com nome e preço
  atalhos = PRODUTOS_AVULSOS;

  // Cada campo do formulário é um signal
  cliente = signal('');
  whatsapp = signal('');
  data = signal(paraTexto(new Date()));
  hora = signal('');
  entrega = signal(false);
  endereco = signal('');
  tema = signal('');
  observacoes = signal('');
  sinalPago = signal(false);
  itens = signal<ItemDigitado[]>([{ nome: '', detalhes: '', quantidade: 1, preco: 0 }]);

  tentouSalvar = signal(false);
  salvando = signal(false); // trava contra clique duplo

  total = computed(() => this.itens().reduce((soma, item) => soma + item.quantidade * item.preco, 0));

  erros = computed(() => ({
    cliente: this.cliente().trim() ? '' : 'Digite o nome do cliente.',
    data: this.data() ? '' : 'Escolha a data.',
    hora: this.hora() ? '' : 'Escolha o horário.',
    endereco: this.entrega() && !this.endereco().trim() ? 'Digite o endereço da entrega.' : '',
    itens: this.itens().some((item) => item.nome.trim() && item.quantidade > 0)
      ? ''
      : 'Coloque pelo menos um item com nome e quantidade.',
  }));

  temErro = computed(() => Object.values(this.erros()).some((erro) => erro !== ''));

  /** Pega o texto digitado num campo */
  texto(evento: Event): string {
    return (evento.target as HTMLInputElement).value;
  }

  /** WhatsApp com máscara: arruma o que aparece no campo e guarda já formatado */
  digitarWhatsapp(evento: Event) {
    const campo = evento.target as HTMLInputElement;
    campo.value = mascaraDeTelefone(campo.value);
    this.whatsapp.set(campo.value);
  }

  /** Muda um pedaço de um item (ex.: a quantidade do item 2) */
  mudarItem(posicao: number, campo: keyof ItemDigitado, evento: Event) {
    const valor = this.texto(evento);
    this.itens.update((lista) =>
      lista.map((item, i) =>
        i === posicao
          ? { ...item, [campo]: campo === 'quantidade' || campo === 'preco' ? Number(valor) || 0 : valor }
          : item,
      ),
    );
  }

  adicionarItem(nome = '', preco = 0, quantidade = 1) {
    this.itens.update((lista) => {
      // Se a única linha está vazia, usa ela em vez de criar outra
      const soTemLinhaVazia = lista.length === 1 && !lista[0].nome.trim();
      const novo = { nome, detalhes: '', quantidade, preco };
      return soTemLinhaVazia ? [novo] : [...lista, novo];
    });
  }

  tirarItem(posicao: number) {
    this.itens.update((lista) => lista.filter((_, i) => i !== posicao));
  }

  salvar() {
    this.tentouSalvar.set(true);
    if (this.temErro() || this.salvando()) return;
    this.salvando.set(true);

    const id = this.caderno.adicionar({
      data: this.data(),
      hora: this.hora(),
      cliente: this.cliente().trim(),
      whatsapp: this.whatsapp().trim(),
      entrega: this.entrega(),
      endereco: this.entrega() ? this.endereco().trim() : '',
      itens: this.itens()
        .filter((item) => item.nome.trim() && item.quantidade > 0)
        .map((item) => ({
          nome: item.nome.trim(),
          detalhes: item.detalhes.split(',').map((d) => d.trim()).filter((d) => d),
          quantidade: item.quantidade,
          precoUnitario: item.preco,
        })),
      tema: this.tema().trim(),
      observacoes: this.observacoes().trim(),
      sinalPago: this.sinalPago(),
      // Regra da mãe: sem sinal, o pedido fica esperando; com sinal, já está confirmado
      situacao: this.sinalPago() ? 'confirmado' : 'aguardando-sinal',
    });

    this.router.navigate(['/painel/pedidos', id]);
  }
}
