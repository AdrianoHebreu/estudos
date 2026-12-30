// Módulo 14 · Projeto Biblioteca: os casos de uso (o núcleo hexagonal)
// Testes: bun test 14-Projeto-Final/biblioteca/testes/servico.test.ts
import {
  type Emprestimo,
  type EstadoDoExemplar,
  type Leitor,
  REGRAS,
  type Reserva,
} from "../../../00-Introducao/exemplos/biblioteca.ts";
import {
  falha,
  motivoDeBloqueio,
  motivoParaNaoRenovar,
  multaCent,
  type Resultado,
  somarDias,
  sucesso,
} from "./dominio.ts";
import type { Registo, Relogio, Repositorio } from "./portas.ts";

export interface LivroNoCatalogo {
  id: string;
  titulo: string;
  disponiveis: number;
  total: number;
  reservas: number;
}

export interface Devolucao {
  emprestimoId: string;
  exemplarId: string;
  multaCent: number;
  estado: EstadoDoExemplar;
  guardadoPara: number | null;
}

export interface SituacaoDasMultas {
  leitorId: number;
  porPagarCent: number; // empréstimos devolvidos, menos os pagamentos
  aCorrerCent: number; // empréstimos ainda ativos e em atraso
  bloqueio: string | null;
}

const ESTADO_EM_TEXTO: Record<EstadoDoExemplar, string> = {
  disponivel: "disponível",
  emprestado: "emprestado",
  reservado: "reservado",
  em_reparacao: "em reparação",
};

const ativo = (e: Emprestimo) => e.dataDevolucao === null;
const naoExiste = <T>(oQue: string) =>
  falha<T>("nao_encontrado", `Não existe ${oQue}`);

export class ServicoDaBiblioteca {
  constructor(
    private readonly repo: Repositorio,
    private readonly hoje: Relogio,
    private readonly registo: Registo,
  ) {}

  listarLivros(): LivroNoCatalogo[] {
    return this.repo.livros().map((livro) => {
      const exemplares = this.repo.exemplares(livro.id);
      return {
        id: livro.id,
        titulo: livro.titulo,
        disponiveis: exemplares.filter((e) => e.estado === "disponivel").length,
        total: exemplares.length,
        reservas: this.repo.reservas(livro.id).length,
      };
    });
  }

  consultarMultas(leitorId: number): Resultado<SituacaoDasMultas> {
    const leitor = this.repo.leitor(leitorId);
    if (!leitor) return naoExiste(`o leitor ${leitorId}`);
    return sucesso(this.situacao(leitor));
  }

  requisitar(leitorId: number, exemplarId: string): Resultado<Emprestimo> {
    const leitor = this.repo.leitor(leitorId);
    if (!leitor) return naoExiste(`o leitor ${leitorId}`);
    const exemplar = this.repo.exemplar(exemplarId);
    if (!exemplar) return naoExiste(`o exemplar ${exemplarId}`);
    const { bloqueio } = this.situacao(leitor);
    if (bloqueio) {
      return falha(
        "recusado",
        `${leitor.nome} não pode requisitar: ${bloqueio}`,
      );
    }
    const limite = REGRAS.limiteDeEmprestimos[leitor.tipo];
    if (this.repo.emprestimos(leitorId).filter(ativo).length >= limite) {
      return falha("recusado", `${leitor.nome} já tem ${limite} empréstimos`);
    }
    // Um exemplar guardado só sai para o primeiro da fila de reservas.
    const primeira = this.repo.reservas(exemplar.livroId)[0];
    const guardadoParaEle =
      exemplar.estado === "reservado" && primeira?.leitorId === leitorId;
    if (exemplar.estado !== "disponivel" && !guardadoParaEle) {
      const estado = ESTADO_EM_TEXTO[exemplar.estado];
      return falha("recusado", `O exemplar ${exemplarId} está ${estado}`);
    }
    const hoje = this.hoje();
    const novo: Emprestimo = {
      id: this.repo.proximoId("P"),
      exemplarId,
      leitorId,
      dataEmprestimo: hoje,
      dataLimite: somarDias(hoje, REGRAS.prazoDias),
      dataDevolucao: null,
      renovacoes: 0,
    };
    this.repo.emTransacao(() => {
      this.repo.guardarEmprestimo(novo);
      this.repo.guardarExemplar({ ...exemplar, estado: "emprestado" });
      if (guardadoParaEle && primeira) this.repo.apagarReserva(primeira.id);
    });
    return sucesso(novo);
  }

  devolver(emprestimoId: string): Resultado<Devolucao> {
    const e = this.repo.emprestimo(emprestimoId);
    if (!e) return naoExiste(`o empréstimo ${emprestimoId}`);
    if (!ativo(e)) {
      return falha("recusado", `O empréstimo ${emprestimoId} já foi devolvido`);
    }
    const exemplar = this.repo.exemplar(e.exemplarId);
    const leitor = this.repo.leitor(e.leitorId);
    if (!exemplar || !leitor) throw new Error(`Dados incoerentes: ${e.id}`);
    const devolvido = { ...e, dataDevolucao: this.hoje() };
    const primeira = this.repo.reservas(exemplar.livroId)[0];
    const estado = primeira ? "reservado" : "disponivel";
    this.repo.emTransacao(() => {
      this.repo.guardarEmprestimo(devolvido);
      this.repo.guardarExemplar({ ...exemplar, estado });
    });
    if (primeira) {
      this.registo.info("exemplar guardado", {
        exemplarId: exemplar.id,
        reservaId: primeira.id,
        leitorId: primeira.leitorId,
      });
    }
    return sucesso({
      emprestimoId,
      exemplarId: exemplar.id,
      multaCent: multaCent(devolvido, leitor.tipo, this.hoje()),
      estado,
      guardadoPara: primeira?.leitorId ?? null,
    });
  }

  renovar(emprestimoId: string): Resultado<Emprestimo> {
    const e = this.repo.emprestimo(emprestimoId);
    if (!e) return naoExiste(`o empréstimo ${emprestimoId}`);
    const exemplar = this.repo.exemplar(e.exemplarId);
    const haReservas =
      exemplar !== undefined && this.repo.reservas(exemplar.livroId).length > 0;
    const motivo = motivoParaNaoRenovar(e, haReservas, this.hoje());
    if (motivo) {
      return falha("recusado", `Não é possível renovar ${e.id}: ${motivo}`);
    }
    const renovado = {
      ...e,
      dataLimite: somarDias(e.dataLimite, REGRAS.prazoDias),
      renovacoes: e.renovacoes + 1,
    };
    this.repo.guardarEmprestimo(renovado);
    return sucesso(renovado);
  }

  reservar(
    leitorId: number,
    livroId: string,
  ): Resultado<Reserva & { posicao: number }> {
    const leitor = this.repo.leitor(leitorId);
    if (!leitor) return naoExiste(`o leitor ${leitorId}`);
    const livro = this.repo.livro(livroId);
    if (!livro) return naoExiste(`o livro ${livroId}`);
    const fila = this.repo.reservas(livroId);
    if (fila.some((r) => r.leitorId === leitorId)) {
      const texto = `${leitor.nome} já tem uma reserva de ${livro.titulo}`;
      return falha("recusado", texto);
    }
    const reserva: Reserva = {
      id: this.repo.proximoId("R"),
      livroId,
      leitorId,
      data: this.hoje(),
    };
    this.repo.guardarReserva(reserva);
    return sucesso({ ...reserva, posicao: fila.length + 1 });
  }

  private situacao(leitor: Leitor): SituacaoDasMultas {
    const hoje = this.hoje();
    const todos = this.repo.emprestimos(leitor.id);
    const ativos = todos.filter(ativo);
    const multas = (lista: Emprestimo[]) =>
      lista.reduce((soma, e) => soma + multaCent(e, leitor.tipo, hoje), 0);
    const pagos = this.repo
      .pagamentos(leitor.id)
      .reduce((soma, p) => soma + p.valorCent, 0);
    const porPagarCent = multas(todos.filter((e) => !ativo(e))) - pagos;
    return {
      leitorId: leitor.id,
      porPagarCent,
      aCorrerCent: multas(ativos),
      bloqueio: motivoDeBloqueio(porPagarCent, ativos, hoje),
    };
  }
}
