import { Injectable, signal } from '@angular/core';
import { DECORACOES, GRUPOS_DO_BOLO, PRODUTOS_AVULSOS } from '../dados/cardapio-exemplo';
import { GrupoDeOpcoes, Opcao, ProdutoAvulso } from '../dados/modelos';

// O cardápio que a confeiteira edita no painel.
// Por enquanto fica só na memória. No TCC 2, cada mudança vai pra API,
// o banco guarda, e o site do cliente passa a mostrar os preços novos.
@Injectable({ providedIn: 'root' })
export class CardapioDoPainel {
  grupos = signal<GrupoDeOpcoes[]>(structuredClone([...GRUPOS_DO_BOLO, DECORACOES]));
  avulsos = signal<ProdutoAvulso[]>(structuredClone(PRODUTOS_AVULSOS));

  /** Muda um campo de uma opção (ex.: o preço do recheio de Nutella) */
  mudarOpcao(grupoId: string, opcaoId: string, mudanca: Partial<Opcao>) {
    this.grupos.update((grupos) =>
      grupos.map((grupo) =>
        grupo.id !== grupoId
          ? grupo
          : { ...grupo, opcoes: grupo.opcoes.map((o) => (o.id === opcaoId ? { ...o, ...mudanca } : o)) },
      ),
    );
  }

  novaOpcao(grupoId: string) {
    const nova: Opcao = { id: 'nova-' + Date.now(), nome: '', preco: 0, disponivel: true };
    this.grupos.update((grupos) =>
      grupos.map((grupo) => (grupo.id === grupoId ? { ...grupo, opcoes: [...grupo.opcoes, nova] } : grupo)),
    );
  }

  tirarOpcao(grupoId: string, opcaoId: string) {
    this.grupos.update((grupos) =>
      grupos.map((grupo) =>
        grupo.id === grupoId ? { ...grupo, opcoes: grupo.opcoes.filter((o) => o.id !== opcaoId) } : grupo,
      ),
    );
  }

  mudarAvulso(id: string, mudanca: Partial<ProdutoAvulso>) {
    this.avulsos.update((lista) => lista.map((p) => (p.id === id ? { ...p, ...mudanca } : p)));
  }
}
