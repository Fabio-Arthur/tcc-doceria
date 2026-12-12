import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Calendario } from '../calendario/calendario';
import { DesenhoDoBolo } from '../desenho-do-bolo/desenho-do-bolo';
import { Etapas } from '../etapas/etapas';
import { mascaraDeTelefone } from '../../dados/telefone';
import { PedidoEmAndamento } from '../pedido-em-andamento';

// Antecedência mínima do pedido. Ainda vamos confirmar com a mãe quantos dias são.
const DIAS_DE_ANTECEDENCIA = 3;

@Component({
  imports: [Calendario, CurrencyPipe, DesenhoDoBolo, Etapas, RouterLink],
  selector: 'app-revisao',
  styleUrl: './revisao.scss',
  templateUrl: './revisao.html',
})
export class Revisao {
  private router = inject(Router);
  pedido = inject(PedidoEmAndamento);

  horarios = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  antecedencia = DIAS_DE_ANTECEDENCIA;

  // A data mais cedo que dá pra escolher (hoje + antecedência), no formato do campo: 2026-12-14
  dataMinima = this.formatarData(new Date(Date.now() + DIAS_DE_ANTECEDENCIA * 24 * 60 * 60 * 1000));

  // ----- O bolo resumido numa linha -----
  private parteDoBolo(titulo: string): string {
    return this.pedido.linhasDoBolo().find((linha) => linha.titulo === titulo)?.nome ?? '';
  }
  /** Ex.: "Bolo redondo 20 cm" */
  nomeDoBolo = computed(() => `Bolo ${this.parteDoBolo('Formato').toLowerCase()} ${this.parteDoBolo('Tamanho')}`);
  /** Ex.: "Chocolate · Ninho com morango · Ganache · Floral" */
  partesDoBolo = computed(() =>
    this.pedido
      .linhasDoBolo()
      .filter((linha) => linha.titulo !== 'Tamanho' && linha.titulo !== 'Formato')
      .map((linha) => linha.nome)
      .join(' · '),
  );
  /** A soma de todas as partes do bolo */
  precoDoBolo = computed(() => this.pedido.linhasDoBolo().reduce((soma, linha) => soma + linha.valor, 0));

  // Os erros só aparecem depois que a pessoa tentou enviar (não assusta quem acabou de chegar)
  tentouEnviar = signal(false);
  enviando = signal(false); // trava contra clique duplo

  erros = computed(() => {
    const p = this.pedido;
    return {
      nome: p.nome().trim().length < 2 ? 'Digite seu nome.' : '',
      whatsapp: p.whatsapp().replace(/\D/g, '').length < 10 ? 'Digite o WhatsApp com DDD.' : '',
      endereco: p.entrega() && p.endereco().trim().length < 5 ? 'Digite o endereço da entrega.' : '',
      data: !p.data()
        ? 'Escolha a data.'
        : p.data() < this.dataMinima
          ? `Precisamos de pelo menos ${DIAS_DE_ANTECEDENCIA} dias de antecedência.`
          : '',
      hora: !p.hora() ? 'Escolha o horário.' : '',
    };
  });

  temErro = computed(() => Object.values(this.erros()).some((erro) => erro !== ''));

  /** Pega o texto digitado num campo */
  texto(evento: Event): string {
    return (evento.target as HTMLInputElement).value;
  }

  /** WhatsApp com máscara: arruma o que aparece no campo e guarda já formatado */
  digitarWhatsapp(evento: Event) {
    const campo = evento.target as HTMLInputElement;
    campo.value = mascaraDeTelefone(campo.value);
    this.pedido.whatsapp.set(campo.value);
  }

  enviar() {
    this.tentouEnviar.set(true);
    if (this.temErro() || this.enviando()) return; // com erro, ou já enviando: não manda de novo

    this.enviando.set(true);
    // Finge que está mandando pro servidor (no TCC 2: POST /publico/pedidos)
    setTimeout(() => {
      this.pedido.enviar();
      this.router.navigate(['/pedido/enviado']);
    }, 800);
  }

  private formatarData(data: Date): string {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
  }
}
