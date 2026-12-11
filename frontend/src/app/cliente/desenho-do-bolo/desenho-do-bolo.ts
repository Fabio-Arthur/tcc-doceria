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
const LARGURAS: Record<string, number> = { '15': 84, '20': 104, '25': 124, '30': 144 };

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

  largura = computed(() => {
    const base = LARGURAS[this.escolha('tamanho')] ?? 104;
    // Retangular é mais comprido, mas no máximo 160 pra caber no desenho
    return this.escolha('formato') === 'retangular' ? Math.min(base * 1.25, 160) : base;
  });

  /** Na caixa (quadrado/retangular) o lado aparece só à direita.
      Por isso puxo o bolo 6 pra esquerda: assim ele fica no meio do prato. */
  private deslocamento = computed(() => (this.redondo() ? 0 : 6));

  /** O prato é um pouco maior que o bolo (mas cabe no desenho) */
  larguraDoPrato = computed(() => Math.min(this.largura() / 2 + 18 + this.deslocamento(), 98));

  esquerda = computed(() => 100 - this.largura() / 2 - this.deslocamento()); // onde o bolo começa
  direita = computed(() => 100 + this.largura() / 2 - this.deslocamento()); // onde o bolo termina

  corCobertura = computed(() => CORES_DA_COBERTURA[this.escolha('cobertura')] ?? '#fff1cc');
  corMassa = computed(() => CORES_DA_MASSA[this.escolha('massa')] ?? '#ffe7a3');
  corRecheio = computed(() => CORES_DO_RECHEIO[this.escolha('recheio')] ?? '#f3c9a0');
  cobertura = computed(() => this.escolha('cobertura'));
  decoracao = computed(() => this.pedido.decoracao());

  /** O texto da plaquinha do tema (curto, pra caber) */
  tema = computed(() => this.pedido.tema().trim().slice(0, 14) || 'Seu tema');

  // ----- Pontos do desenho -----

  /** Bolo redondo: a lateral é um retângulo com a parte de baixo curva */
  lateralRedonda = computed(
    () => `M ${this.esquerda()} 62 V 120 A ${this.largura() / 2} 10 0 0 0 ${this.direita()} 120 V 62 Z`,
  );

  /** Bolo quadrado/retangular: o tampo (em cima) e o lado direito, pra parecer uma caixa */
  tampo = computed(() => `${this.esquerda()},62 ${this.esquerda() + 12},50 ${this.direita() + 12},50 ${this.direita()},62`);
  lado = computed(() => `${this.direita()},62 ${this.direita() + 12},50 ${this.direita() + 12},108 ${this.direita()},120`);

  /** A altura da beirada da frente (onde ficam os pingos e as bolinhas) */
  beirada = computed(() => (this.redondo() ? 72 : 62));

  /** O meio do topo do bolo (onde vai a decoração) */
  meioDoTopo = computed(() => (this.redondo() ? { x: 100, y: 62 } : { x: 100, y: 56 }));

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
