import { computed, inject, Injectable, signal } from '@angular/core';
import { DECORACOES, GRUPOS_DO_BOLO, PRODUTOS_AVULSOS } from '../dados/cardapio-exemplo';
import { GrupoDeOpcoes, ItemPedido, Opcao, ProdutoAvulso } from '../dados/modelos';
import { PedidosDoPainel } from '../painel/pedidos-do-painel';

/** Uma linha do resumo: o que o cliente escolheu e quanto isso custa. */
export interface LinhaDoResumo {
  titulo: string; // ex.: "Recheio"
  nome: string; // ex.: "Nutella"
  valor: number;
}

// O "carrinho" do cliente: guarda as escolhas enquanto ele passa pelas telas.
// providedIn: 'root' = existe UM só pro site todo, então todas as telas enxergam o mesmo.
//
// IMPORTANTE: este subtotal é só uma prévia pro cliente ver. Quem calcula o preço
// de verdade é a API (TCC 2), porque o navegador pode ser "mexido" por alguém espertinho.
@Injectable({ providedIn: 'root' })
export class PedidoEmAndamento {
  // O caderno de pedidos (no TCC 2 vira a API). É por ele que o pedido chega na confeiteira.
  private caderno = inject(PedidosDoPainel);

  // ----- Bolo -----
  querBolo = signal(true);
  escolhasDoBolo = signal<Record<string, string>>({}); // ex.: { tamanho: '20', massa: 'chocolate' }
  decoracao = signal('simples');
  tema = signal('');

  // ----- Docinhos e salgados: quantos de cada (ex.: { brigadeiro: 50 }) -----
  quantidades = signal<Record<string, number>>({});
  // Detalhes separados em campos (fica mais fácil pra confeiteira ler)
  frase = signal(''); // o que vai escrito no bolo
  restricoes = signal(''); // ex.: sem lactose, sem glúten
  observacoes = signal(''); // o resto

  // ----- Dados do cliente (tela de revisão) -----
  nome = signal('');
  whatsapp = signal('');
  entrega = signal(false);
  endereco = signal('');
  data = signal('');
  hora = signal('');

  // ----- Depois de enviar -----
  codigoEnviado = signal('');
  totalEnviado = signal(0);
  // O número do pedido enviado. Fica guardado no navegador pro cliente acompanhar a resposta.
  idEnviado = signal<number | null>(Number(globalThis.localStorage?.getItem('confeite-se:meu-pedido')) || null);

  /** O pedido enviado, do jeito que está no caderno (a situação muda quando a confeiteira responde) */
  pedidoEnviado = computed(() => {
    const id = this.idEnviado();
    return id === null ? undefined : this.caderno.buscar(id);
  });

  /** A opção escolhida em um grupo (ou undefined se ainda não escolheu) */
  escolhida(grupo: GrupoDeOpcoes): Opcao | undefined {
    if (grupo.id === 'decoracao') return grupo.opcoes.find((o) => o.id === this.decoracao());
    return grupo.opcoes.find((o) => o.id === this.escolhasDoBolo()[grupo.id]);
  }

  escolher(grupo: GrupoDeOpcoes, opcao: Opcao) {
    if (grupo.id === 'decoracao') {
      this.decoracao.set(opcao.id);
      return;
    }
    // update = pega o valor antigo e devolve um novo (com a escolha nova por cima)
    this.escolhasDoBolo.update((antigas) => ({ ...antigas, [grupo.id]: opcao.id }));
  }

  /** Já escolheu tamanho, formato, massa, recheio e cobertura? */
  boloCompleto = computed(() => GRUPOS_DO_BOLO.every((grupo) => this.escolhasDoBolo()[grupo.id]));

  mudarQuantidade(produto: ProdutoAvulso, sentido: 1 | -1) {
    this.quantidades.update((antigas) => {
      const atual = antigas[produto.id] ?? 0;
      const nova = Math.max(0, atual + sentido * produto.pacote); // nunca fica negativo
      return { ...antigas, [produto.id]: nova };
    });
  }

  /** As linhas do resumo: cada escolha do bolo + cada docinho/salgado, com o preço */
  linhasDoBolo = computed((): LinhaDoResumo[] => {
    if (!this.querBolo()) return [];
    const linhas: LinhaDoResumo[] = [];
    for (const grupo of [...GRUPOS_DO_BOLO, DECORACOES]) {
      const opcao = this.escolhida(grupo);
      if (opcao) linhas.push({ titulo: grupo.titulo, nome: opcao.nome, valor: opcao.preco });
    }
    return linhas;
  });

  linhasAvulsas = computed((): LinhaDoResumo[] =>
    PRODUTOS_AVULSOS.filter((produto) => (this.quantidades()[produto.id] ?? 0) > 0).map((produto) => {
      const quantidade = this.quantidades()[produto.id];
      return { titulo: `${quantidade}×`, nome: produto.nome, valor: quantidade * produto.precoUnitario };
    }),
  );

  subtotal = computed(() =>
    [...this.linhasDoBolo(), ...this.linhasAvulsas()].reduce((soma, linha) => soma + linha.valor, 0),
  );

  /** Regra da mãe: o pedido só é confirmado depois do sinal de 50% */
  sinal = computed(() => this.subtotal() / 2);

  /** Tem alguma coisa no pedido? (bolo completo ou pelo menos um docinho/salgado) */
  temAlgo = computed(
    () => (this.querBolo() && this.boloCompleto()) || this.linhasAvulsas().length > 0,
  );

  /**
   * Manda o pedido pra confeiteira (no TCC 2, aqui vai o POST /publico/pedidos).
   * Ele chega "Pra conferir": o cliente só paga o sinal DEPOIS que ela aceitar.
   */
  enviar() {
    const itens: ItemPedido[] = [];
    const bolo = this.linhasDoBolo();
    if (bolo.length > 0) {
      const parte = (titulo: string) => bolo.find((linha) => linha.titulo === titulo)?.nome ?? '';
      itens.push({
        nome: `Bolo ${parte('Tamanho')}`,
        detalhes: [
          parte('Formato'),
          `Massa: ${parte('Massa').toLowerCase()}`,
          `Recheio: ${parte('Recheio').toLowerCase()}`,
          `Cobertura: ${parte('Cobertura').toLowerCase()}`,
          `Decoração: ${parte('Decoração').toLowerCase()}`,
        ],
        quantidade: 1,
        precoUnitario: bolo.reduce((soma, linha) => soma + linha.valor, 0), // o preço fica copiado no pedido
      });
    }
    for (const produto of PRODUTOS_AVULSOS) {
      const quantidade = this.quantidades()[produto.id] ?? 0;
      if (quantidade > 0) itens.push({ nome: produto.nome, detalhes: [], quantidade, precoUnitario: produto.precoUnitario });
    }
    const observacoes = [
      this.frase() && `Frase no bolo: "${this.frase()}"`,
      this.restricoes() && `Restrição: ${this.restricoes()}`,
      this.observacoes(),
    ].filter(Boolean).join(' · ');

    const id = this.caderno.adicionar({
      data: this.data(), hora: this.hora(), cliente: this.nome().trim(), whatsapp: this.whatsapp(),
      entrega: this.entrega(), endereco: this.entrega() ? this.endereco() : '',
      itens, tema: this.tema(), observacoes, sinalPago: false, situacao: 'aguardando-confirmacao',
    });
    this.idEnviado.set(id);
    globalThis.localStorage?.setItem('confeite-se:meu-pedido', String(id));
    this.totalEnviado.set(this.subtotal());
    this.codigoEnviado.set(`CS-${id}`);
  }

  /** Começa um pedido novo do zero */
  limpar() {
    this.querBolo.set(true);
    this.escolhasDoBolo.set({});
    this.decoracao.set('simples');
    this.tema.set('');
    this.quantidades.set({});
    this.frase.set('');
    this.restricoes.set('');
    this.observacoes.set('');
    this.entrega.set(false);
    this.endereco.set('');
    this.data.set('');
    this.hora.set('');
    this.codigoEnviado.set('');
    this.totalEnviado.set(0);
    this.idEnviado.set(null);
    globalThis.localStorage?.removeItem('confeite-se:meu-pedido');
  }
}
