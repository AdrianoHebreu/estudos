// Módulo 12 · Exemplo 04: módulos que só comunicam por eventos
// Executar: bun run 12-Arquitetura-de-Software/exemplos/04-eventos.ts
import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";

type Evento =
  | { tipo: "ExemplarDevolvido"; exemplarId: string; livroId: string }
  | { tipo: "ExemplarGuardado"; exemplarId: string; leitorId: number };

type Ouvinte<T extends Evento["tipo"]> = (
  evento: Extract<Evento, { tipo: T }>,
) => void;

class Barramento {
  private readonly ouvintes = new Map<string, ((e: Evento) => void)[]>();

  subscrever<T extends Evento["tipo"]>(tipo: T, ouvinte: Ouvinte<T>): void {
    const lista = this.ouvintes.get(tipo) ?? [];
    lista.push((e) => ouvinte(e as Extract<Evento, { tipo: T }>));
    this.ouvintes.set(tipo, lista);
  }

  publicar(evento: Evento): void {
    console.log(`[evento] ${evento.tipo} ${evento.exemplarId}`);
    for (const ouvinte of this.ouvintes.get(evento.tipo) ?? []) ouvinte(evento);
  }
}

const dados = carregarBiblioteca();
const barramento = new Barramento();

// Módulo de reservas: reage às devoluções; não conhece os empréstimos.
barramento.subscrever("ExemplarDevolvido", (e) => {
  const fila = dados.reservas
    .filter((r) => r.livroId === e.livroId)
    .sort((a, b) => a.data.localeCompare(b.data));
  const primeira = fila[0];
  if (primeira === undefined) {
    console.log(`  reservas: ninguém espera por ${e.livroId}`);
    return;
  }
  console.log(`  reservas: ${e.exemplarId} guardado para ${primeira.id}`);
  barramento.publicar({
    tipo: "ExemplarGuardado",
    exemplarId: e.exemplarId,
    leitorId: primeira.leitorId,
  });
});

// Módulo de avisos: reage aos exemplares guardados; não conhece as reservas.
barramento.subscrever("ExemplarGuardado", (e) => {
  const leitor = dados.leitores.find((l) => l.id === e.leitorId);
  console.log(`  avisos: email para ${leitor?.email ?? "(sem email)"}`);
});

// Módulo de estatísticas: conta as devoluções, sem que ninguém saiba dele.
let devolucoes = 0;
barramento.subscrever("ExemplarDevolvido", () => {
  devolucoes += 1;
});

// O módulo de empréstimos só publica o facto: «devolveram o exemplar».
barramento.publicar({
  tipo: "ExemplarDevolvido",
  exemplarId: "E05",
  livroId: "L03",
});
barramento.publicar({
  tipo: "ExemplarDevolvido",
  exemplarId: "E06",
  livroId: "L04",
});
console.log(`Devoluções contadas: ${devolucoes}`);
