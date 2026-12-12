import { Component, computed, inject, input } from '@angular/core';
import { PedidoEmAndamento } from '../pedido-em-andamento';

// A cor de cada escolha no desenho (o id da opção → a cor).
// Opção nova que não está aqui usa a cor padrão.
const CORES_DA_MASSA: Record<string, string> = {
  baunilha: '#ffe7a3',
  chocolate: '#7a4528',
  cenoura: '#ffb347',
  'red-velvet': '#c23b3b',
};
const CORES_DO_RECHEIO: Record<string, string> = {
  brigadeiro: '#4a2616',
  'doce-de-leite': '#d39a4f',
  'ninho-morango': '#ffb3cc',
  nutella: '#5c3317',
};
const CORES_DA_COBERTURA: Record<string, string> = {
  chantininho: '#fffaf2',
  ganache: '#5a2e1a',
  'pasta-americana': '#ffd6e7',
};

// Largura do bolo no desenho, conforme o tamanho escolhido
const LARGURAS: Record<string, number> = { '15': 70, '20': 88, '25': 106, '30': 124 };

// A "câmera" olha o bolo um pouco de cima. INCLINACAO diz o quanto um círculo achata:
// um prato de 100 de largura aparece com 28 de altura. O prato e o bolo usam a MESMA
// inclinação, por isso o bolo parece apoiado no meio do prato (igual foto de comida).
const INCLINACAO = 0.28;
const ALTURA_DO_BOLO = 56;
const MEIO_DO_PRATO = 119; // altura (y) do centro do prato; o bolo fica centralizado nele

// Bolo sem cobertura: as faixas de recheio que aparecem na lateral.
// Cada par é [começo, fim], medido de cima pra baixo (o bolo tem 56 de altura).
const FAIXAS_DE_RECHEIO = [[0, 6], [19, 26], [39, 46]];

// O desenho do bolo, que muda conforme o cliente escolhe.
// É um SVG: um desenho feito de formas (retângulo, círculo, elipse) que o Angular
// consegue mudar igual muda um texto. O desenho tem 200 de largura e o bolo fica no meio (x = 100).
@Component({
  selector: 'app-desenho-do-bolo',
  styleUrl: './desenho-do-bolo.scss',
  templateUrl: './desenho-do-bolo.html',
})
export class DesenhoDoBolo {
  pedido = inject(PedidoEmAndamento);

  pequeno = input(false); // versão miniatura (na barra de baixo, no celular)

  /** O id escolhido num grupo (ex.: escolha('massa') → 'chocolate'), ou '' se não escolheu */
  private escolha(grupo: string): string {
    return this.pedido.escolhasDoBolo()[grupo] ?? '';
  }

  /** Já escolheu alguma coisa? Se não, o desenho fica apagadinho */
  comecou = computed(() => Object.keys(this.pedido.escolhasDoBolo()).length > 0);

  redondo = computed(() => this.escolha('formato') !== 'quadrado' && this.escolha('formato') !== 'retangular');

  /** O lado do bolo conforme o tamanho (também é o quanto ele vai pra trás) */
  ladoBase = computed(() => LARGURAS[this.escolha('tamanho')] ?? 88);

  largura = computed(() => {
    // Retangular é mais comprido, mas no máximo 150 pra caber no prato
    return this.escolha('formato') === 'retangular' ? Math.min(this.ladoBase() * 1.25, 150) : this.ladoBase();
  });

  /** Quanto o bolo "vai pra trás" no desenho (a parte de cima que a gente vê) */
  profundidade = computed(() => this.ladoBase() * INCLINACAO);

  // O prato: bem maior que o bolo e achatado pela mesma inclinação
  meioDoPrato = MEIO_DO_PRATO;
  larguraDoPrato = computed(() => Math.min(this.largura() / 2 + 34, 97));
  alturaDoPrato = computed(() => this.larguraDoPrato() * INCLINACAO);

  esquerda = computed(() => 100 - this.largura() / 2); // onde o bolo começa
  direita = computed(() => 100 + this.largura() / 2); // onde o bolo termina

  corCobertura = computed(() => CORES_DA_COBERTURA[this.escolha('cobertura')] ?? '#fff1cc');
  corMassa = computed(() => CORES_DA_MASSA[this.escolha('massa')] ?? '#ffe7a3');
  corRecheio = computed(() => CORES_DO_RECHEIO[this.escolha('recheio')] ?? '#f3c9a0');
  cobertura = computed(() => this.escolha('cobertura'));

  /** Sem cobertura (naked ou no acetato): a lateral mostra a massa e o recheio, e o topo é recheio */
  semCobertura = computed(() => this.cobertura() === 'sem-cobertura');
  corDaLateral = computed(() => (this.semCobertura() ? this.corMassa() : this.corCobertura()));
  corDoTopo = computed(() => (this.semCobertura() ? this.corRecheio() : this.corCobertura()));
  decoracao = computed(() => this.pedido.decoracao());

  /** O texto da plaquinha do tema (curto, pra caber) */
  tema = computed(() => this.pedido.tema().trim().slice(0, 14) || 'Seu tema');

  // ----- Pontos do desenho -----
  // O centro do bolo fica no centro do prato. O topo do bolo fica ALTURA_DO_BOLO acima.

  /** A linha do meio do topo (o centro da parte de cima do bolo) */
  topo = MEIO_DO_PRATO - ALTURA_DO_BOLO;

  /** Bolo redondo: a lateral é um retângulo com a parte de baixo curva */
  lateralRedonda = computed(
    () =>
      `M ${this.esquerda()} ${this.topo} V ${MEIO_DO_PRATO} ` +
      `A ${this.largura() / 2} ${this.profundidade() / 2} 0 0 0 ${this.direita()} ${MEIO_DO_PRATO} V ${this.topo} Z`,
  );

  /** Quadrado/retangular: a beirada de cima da frente (a frente fica meia profundidade pra frente do centro) */
  frenteEmCima = computed(() => this.topo + this.profundidade() / 2);

  /** Quadrado/retangular: o tampo é um trapézio que vai pra trás (mais estreito no fundo) */
  tampo = computed(() => {
    const frente = this.frenteEmCima();
    const fundo = frente - this.profundidade();
    const recuo = this.profundidade() / 4; // o fundo fica só um pouco mais estreito (perspectiva)
    return `${this.esquerda()},${frente} ${this.esquerda() + recuo},${fundo} ${this.direita() - recuo},${fundo} ${this.direita()},${frente}`;
  });

  /** A altura da beirada da frente (onde ficam os pingos e as bolinhas) */
  beirada = computed(() => this.topo + this.profundidade() / 2);

  /** O meio do topo do bolo (onde vai a decoração) */
  meioDoTopo = computed(() => ({ x: 100, y: this.topo }));

  /** A fita da pasta americana, perto da base */
  alturaDaFita = computed(() => (this.redondo() ? MEIO_DO_PRATO - 16 : this.frenteEmCima() + ALTURA_DO_BOLO - 16));

  /**
   * As faixas de recheio na lateral (só no bolo sem cobertura).
   * No quadrado é um retângulo; no redondo, a faixa acompanha a curva da frente do bolo.
   */
  faixasDeRecheio = computed(() => {
    const esq = this.esquerda();
    const dir = this.direita();
    if (this.redondo()) {
      const rx = this.largura() / 2;
      const ry = this.profundidade() / 2;
      return FAIXAS_DE_RECHEIO.map(([de, ate]) => {
        const cima = this.topo + de;
        const baixo = this.topo + ate;
        return `M ${esq} ${cima} A ${rx} ${ry} 0 0 0 ${dir} ${cima} V ${baixo} A ${rx} ${ry} 0 0 1 ${esq} ${baixo} Z`;
      });
    }
    const frente = this.frenteEmCima();
    return FAIXAS_DE_RECHEIO.map(([de, ate]) => `M ${esq} ${frente + de} H ${dir} V ${frente + ate} H ${esq} Z`);
  });

  /** Pingos de ganache: 4 pingos de tamanhos diferentes ao longo da beirada */
  pingos = computed(() =>
    [
      { posicao: 0.12, altura: 14 },
      { posicao: 0.36, altura: 22 },
      { posicao: 0.6, altura: 12 },
      { posicao: 0.82, altura: 18 },
    ].map((pingo) => ({ x: this.esquerda() + this.largura() * pingo.posicao, altura: pingo.altura })),
  );

  /** Bolinhas de chantininho: uma a cada 14 de largura */
  bolinhas = computed(() => {
    const lista: number[] = [];
    for (let x = this.esquerda() + 7; x < this.direita(); x += 14) lista.push(x);
    return lista;
  });

  /** Frase embaixo do desenho, ex.: "Redondo de 20 cm" */
  legenda = computed(() => {
    const linhas = this.pedido.linhasDoBolo();
    const formato = linhas.find((l) => l.titulo === 'Formato')?.nome ?? 'Bolo';
    const tamanho = linhas.find((l) => l.titulo === 'Tamanho')?.nome;
    return tamanho ? `${formato} de ${tamanho}` : formato;
  });
}
