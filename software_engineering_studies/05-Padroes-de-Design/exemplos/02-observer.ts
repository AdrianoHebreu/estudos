// Módulo 05 · Exemplo 02: Observer para a reserva disponível, e uma Factory
// Executar: bun run 05-Padroes-de-Design/exemplos/02-observer.ts
import {
  carregarBiblioteca,
  type Leitor,
} from "../../00-Introducao/exemplos/biblioteca.ts";

export interface ReservaDisponivel {
  reservaId: string;
  leitor: Leitor;
  titulo: string;
  guardadoAte: string;
}

export type Observador<E> = (evento: E) => void;

// O sujeito: guarda os observadores e avisa-os, sem saber o que fazem.
export class Canal<E> {
  #observadores: Observador<E>[] = [];

  subscrever(o: Observador<E>): () => void {
    this.#observadores.push(o);
    return () => {
      this.#observadores = this.#observadores.filter((x) => x !== o);
    };
  }

  publicar(evento: E): void {
    for (const o of this.#observadores) o(evento);
  }
}

// Factory: escolhe o notificador certo para cada leitor.
export interface Notificador {
  avisar(e: ReservaDisponivel): string;
}

export function criarNotificador(leitor: Leitor): Notificador {
  if (leitor.email === null) {
    const nome = leitor.nome;
    return {
      avisar: (e) => `Balcão: avisar ${nome} em pessoa (${e.titulo})`,
    };
  }
  const email = leitor.email;
  return {
    avisar: (e) =>
      `Email para ${email}: «${e.titulo}» guardado até ${e.guardadoAte}`,
  };
}

if (import.meta.main) {
  const b = carregarBiblioteca();
  const leitor = (id: number) => b.leitores.find((l) => l.id === id)!;
  const canal = new Canal<ReservaDisponivel>();

  canal.subscrever((e) => console.log(criarNotificador(e.leitor).avisar(e)));
  canal.subscrever((e) => console.log(`[registo] ${e.reservaId} disponível`));
  let avisos = 0;
  const cancelar = canal.subscrever(() => avisos++);

  // O Filipe devolve o E05: a Carla (R01) é a primeira da fila de L03.
  canal.publicar({
    reservaId: "R01",
    leitor: leitor(3),
    titulo: "A Cidade e as Serras",
    guardadoAte: "2026-12-18",
  });
  cancelar();
  // Uma reserva imaginada do Diogo, que não tem email.
  canal.publicar({
    reservaId: "R04",
    leitor: leitor(4),
    titulo: "Mensagem",
    guardadoAte: "2026-12-19",
  });
  console.log(`Avisos contados antes de cancelar a subscrição: ${avisos}`);
}
