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
// um prato de 100 de largura aparece com 28 de altura.
const INCLINACAO = 0.28;
const ALTURA_DO_BOLO = 56;
const MEIO_DO_PRATO = 119; // altura (y) do centro do prato; o bolo fica centralizado nele

// Bolo sem cobertura: as faixas de recheio que aparecem na lateral.
// Cada par é [começo, fim], medido de cima pra baixo (o bolo tem 56 de altura).
const FAIXAS_DE_RECHEIO = [[0, 6], [19, 26], [39, 46]];

// Onde caem os pingos da ganache (0 = ponta esquerda, 1 = ponta direita) e o comprimento de cada um
const PINGOS = [
  { onde: 0.1, comprimento: 12 },
  { onde: 0.27, comprimento: 22 },
  { onde: 0.45, comprimento: 14 },
  { onde: 0.62, comprimento: 26 },
  { onde: 0.8, comprimento: 13 },
  { onde: 0.93, comprimento: 18 },
];

type Ponto = { x: number; y: number };

/**
 * A ganache escorrendo: segue a beirada do bolo e, em alguns pontos, desce um pingo redondinho.
 * Recebe os pontos da beirada (da esquerda pra direita) e devolve o caminho (o "d" do <path>).
 */
function escorrido(beirada: Ponto[]): string {
  const primeiro = beirada[0];
  const ultimo = beirada[beirada.length - 1];
  const largura = ultimo.x - primeiro.x;
  const alturaNo = (x: number) => {
    // acha a altura da beirada naquele x (entre os dois pontos mais perto)
    const i = beirada.findIndex((p) => p.x >= x);
    if (i <= 0) return beirada[Math.max(i, 0)].y;
    const a = beirada[i - 1];
    const b = beirada[i];
    return a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x);
  };
  let d = `M ${primeiro.x} ${primeiro.y}`;
  for (const pingo of PINGOS) {
    const x = primeiro.x + largura * pingo.onde;
    const y = alturaNo(x) + 4;
    const fundo = y + pingo.comprimento * (largura / 110);
    d += ` L ${x - 4} ${y} V ${fundo - 4} A 4 4 0 0 0 ${x + 4} ${fundo - 4} V ${y}`;
  }
  d += ` L ${ultimo.x} ${ultimo.y}`;
  // volta por cima (fica escondido embaixo do topo do bolo)
  for (let i = beirada.length - 2; i >= 1; i--) d += ` L ${beirada[i].x} ${beirada[i].y - 6}`;
  return d + ' Z';
}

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

  /** O lado do bolo conforme o tamanho */
  ladoBase = computed(() => LARGURAS[this.escolha('tamanho')] ?? 88);

  // ----- Cores -----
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

  // ----- O prato -----
  meioDoPrato = MEIO_DO_PRATO;
  larguraDoPrato = computed(() => Math.min((this.redondo() ? this.largura() : this.frente()) / 2 + 34, 97));
  alturaDoPrato = computed(() => this.larguraDoPrato() * INCLINACAO);

  // ===== Bolo REDONDO: um cilindro visto um pouco de cima =====
  largura = computed(() => this.ladoBase());
  rx = computed(() => this.largura() / 2);
  ry = computed(() => (this.ladoBase() * INCLINACAO) / 2);
  esquerda = computed(() => 100 - this.rx());
  direita = computed(() => 100 + this.rx());
  topo = MEIO_DO_PRATO - ALTURA_DO_BOLO;

  /** A lateral: um retângulo com a parte de baixo curva */
  lateralRedonda = computed(
    () =>
      `M ${this.esquerda()} ${this.topo} V ${MEIO_DO_PRATO} ` +
      `A ${this.rx()} ${this.ry()} 0 0 0 ${this.direita()} ${MEIO_DO_PRATO} V ${this.topo} Z`,
  );

  /** A beirada da frente do topo (meia elipse), em pontinhos: é por ali que a ganache escorre */
  private beiradaRedonda(y: number): Ponto[] {
    const pontos: Ponto[] = [];
    for (let i = 0; i <= 24; i++) {
      const x = this.esquerda() + (this.largura() * i) / 24;
      const t = (x - 100) / this.rx();
      pontos.push({ x, y: y + this.ry() * Math.sqrt(Math.max(0, 1 - t * t)) });
    }
    return pontos;
  }

  // ===== Bolo QUADRADO/RETANGULAR: a mesma câmera do redondo e do prato (de frente, um pouco de cima) =====
  // A frente é um retângulo e o tampo é um trapézio que vai pra trás. Como o prato,
  // o bolo é visto bem do meio: por isso o tampo fica centralizado, sem lateral aparecendo.
  frente = computed(() => (this.escolha('formato') === 'retangular' ? Math.min(this.ladoBase() * 1.25, 150) : this.ladoBase()));
  profundidade = computed(() => this.ladoBase() * INCLINACAO);
  frenteEsq = computed(() => 100 - this.frente() / 2);
  frenteDir = computed(() => 100 + this.frente() / 2);
  frenteCima = computed(() => this.topo + this.profundidade() / 2); // a frente fica meia profundidade pra frente do centro
  frenteBaixo = computed(() => this.frenteCima() + ALTURA_DO_BOLO);

  tampo = computed(() => {
    const [e, d, c, p] = [this.frenteEsq(), this.frenteDir(), this.frenteCima(), this.profundidade()];
    const recuo = p / 5; // o fundo fica só um pouquinho mais estreito (perspectiva)
    return `${e},${c} ${e + recuo},${c - p} ${d - recuo},${c - p} ${d},${c}`;
  });

  /** As faixas de recheio (só no bolo sem cobertura): na frente e na lateral */
  faixasDeRecheio = computed(() => {
    if (this.redondo()) {
      const [esq, dir, rx, ry] = [this.esquerda(), this.direita(), this.rx(), this.ry()];
      return FAIXAS_DE_RECHEIO.map(([de, ate]) => {
        const cima = this.topo + de;
        const baixo = this.topo + ate;
        return `M ${esq} ${cima} A ${rx} ${ry} 0 0 0 ${dir} ${cima} V ${baixo} A ${rx} ${ry} 0 0 1 ${esq} ${baixo} Z`;
      });
    }
    const [e, d, c] = [this.frenteEsq(), this.frenteDir(), this.frenteCima()];
    return FAIXAS_DE_RECHEIO.map(([de, ate]) => `M ${e} ${c + de} H ${d} V ${c + ate} H ${e} Z`);
  });

  // ===== Detalhes da cobertura =====

  /** Ganache escorrendo pela beirada da frente */
  ganache = computed(() => {
    if (this.redondo()) return escorrido(this.beiradaRedonda(this.topo));
    const [e, d, c] = [this.frenteEsq(), this.frenteDir(), this.frenteCima()];
    return escorrido([{ x: e, y: c }, { x: d, y: c }]);
  });

  /** Chantininho: bolinhas de bico de confeitar na beirada de cima e na de baixo */
  bolinhasDeCima = computed(() => this.bolinhas(this.redondo() ? this.topo : this.frenteCima()));
  bolinhasDeBaixo = computed(() => this.bolinhas(this.redondo() ? MEIO_DO_PRATO : this.frenteBaixo()));
  private bolinhas(y: number): Ponto[] {
    if (this.redondo()) {
      const pontos = this.beiradaRedonda(y);
      return pontos.filter((_, i) => i % 2 === 1);
    }
    const lista: Ponto[] = [];
    for (let x = this.frenteEsq() + 6; x < this.frenteDir(); x += 12) lista.push({ x, y });
    return lista;
  }

  /** Pasta americana: a fita perto da base e o lacinho na frente */
  alturaDaFita = computed(() => (this.redondo() ? MEIO_DO_PRATO - 14 : this.frenteBaixo() - 14));
  fita = computed(() => {
    const y = this.alturaDaFita();
    if (this.redondo()) {
      const [esq, dir, rx, ry] = [this.esquerda(), this.direita(), this.rx(), this.ry()];
      return `M ${esq} ${y} A ${rx} ${ry} 0 0 0 ${dir} ${y} V ${y + 8} A ${rx} ${ry} 0 0 1 ${esq} ${y + 8} Z`;
    }
    const [e, d] = [this.frenteEsq(), this.frenteDir()];
    return `M ${e} ${y} H ${d} V ${y + 8} H ${e} Z`;
  });
  laco = computed(() => {
    const x = this.redondo() ? 100 : (this.frenteEsq() + this.frenteDir()) / 2;
    const y = this.alturaDaFita() + 4 + (this.redondo() ? this.ry() : 0);
    return { x, y };
  });

  // ===== Decoração em cima =====

  /** O meio do topo do bolo (onde vai a decoração) */
  meioDoTopo = computed<Ponto>(() =>
    this.redondo()
      ? { x: 100, y: this.topo }
      : { x: 100, y: this.frenteCima() - this.profundidade() / 2 },
  );

  /** Floral: 3 flores de 5 pétalas, de cores diferentes */
  flores = computed(() => {
    const { x, y } = this.meioDoTopo();
    const abre = Math.min(this.largura() / 4, 26);
    return [
      { x: x - abre, y: y + 1, cor: '#ff8fb8' },
      { x: x + abre, y: y + 1, cor: '#c9b6ff' },
      { x, y: y - 6, cor: '#ffffff' },
    ].map((flor) => ({
      ...flor,
      petalas: [0, 1, 2, 3, 4].map((i) => ({
        x: flor.x + Math.cos((i * 2 * Math.PI) / 5 - Math.PI / 2) * 5.5,
        y: flor.y + Math.sin((i * 2 * Math.PI) / 5 - Math.PI / 2) * 5.5,
      })),
    }));
  });

  /** Simples: granulado colorido espalhado pelo topo */
  granulado = computed(() => {
    const { x, y } = this.meioDoTopo();
    const cores = ['#e5484d', '#3b82f6', '#22a06b', '#ffc94d', '#b8336a', '#ffffff'];
    const abre = this.largura() / 2 - 12;
    return Array.from({ length: 14 }, (_, i) => {
      const angulo = i * 2.4; // espalha em espiral, sem ficar tudo numa linha
      const raio = ((i % 5) + 1) / 5;
      const px = x + Math.cos(angulo) * abre * raio;
      const py = y + Math.sin(angulo) * (this.redondo() ? this.ry() - 3 : this.profundidade() / 2 - 3) * raio;
      return { x: px, y: py, cor: cores[i % cores.length], giro: (i * 47) % 180 };
    });
  });

  /** Frase embaixo do desenho, ex.: "Redondo de 20 cm" */
  legenda = computed(() => {
    const linhas = this.pedido.linhasDoBolo();
    const formato = linhas.find((l) => l.titulo === 'Formato')?.nome ?? 'Bolo';
    const tamanho = linhas.find((l) => l.titulo === 'Tamanho')?.nome;
    return tamanho ? `${formato} de ${tamanho}` : formato;
  });
}
