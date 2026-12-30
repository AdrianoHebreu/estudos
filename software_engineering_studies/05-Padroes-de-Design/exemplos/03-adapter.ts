// Módulo 05 · Exemplo 03: Adapter para um catálogo externo com outro formato
// Executar: bun run 05-Padroes-de-Design/exemplos/03-adapter.ts
import {
  carregarBiblioteca,
  type Livro,
} from "../../00-Introducao/exemplos/biblioteca.ts";

// A interface que o resto da Biblioteca conhece.
export interface FonteDeLivros {
  procurar(termo: string): readonly Livro[];
}

// O formato do catálogo externo (imaginado): nomes e estrutura diferentes.
export interface RegistoExterno {
  codigo: string;
  title: string;
  authors: { name: string }[];
  firstPublished: string;
  subjects: string[];
}

export interface ClienteDoCatalogoNacional {
  search(query: string): RegistoExterno[];
}

const GENEROS: Record<string, string> = {
  Fiction: "romance",
  Poetry: "poesia",
  "Short stories": "contos",
  "Juvenile fiction": "infantil",
};

// O adaptador: implementa a nossa interface e traduz para a do outro.
export class CatalogoNacionalAdapter implements FonteDeLivros {
  constructor(private readonly cliente: ClienteDoCatalogoNacional) {}

  procurar(termo: string): readonly Livro[] {
    return this.cliente.search(termo).map((r) => ({
      id: r.codigo,
      titulo: r.title,
      autor: r.authors.map((a) => a.name).join(" e "),
      ano: Number.parseInt(r.firstPublished.slice(0, 4), 10),
      genero: GENEROS[r.subjects[0] ?? ""] ?? "outro",
    }));
  }
}

export class CatalogoLocal implements FonteDeLivros {
  constructor(private readonly livros: readonly Livro[]) {}
  procurar(termo: string): readonly Livro[] {
    const t = termo.toLowerCase();
    return this.livros.filter(
      (l) =>
        l.titulo.toLowerCase().includes(t) || l.autor.toLowerCase().includes(t),
    );
  }
}

// Um cliente falso, em memória, no lugar do serviço verdadeiro.
export const clienteFalso: ClienteDoCatalogoNacional = {
  search: (query) =>
    [
      {
        codigo: "CN-0001",
        title: "O Ano da Morte de Ricardo Reis",
        authors: [{ name: "José Saramago" }],
        firstPublished: "1984",
        subjects: ["Fiction"],
      },
      {
        codigo: "CN-0002",
        title: "A Viagem do Elefante",
        authors: [{ name: "José Saramago" }],
        firstPublished: "2008-10-01",
        subjects: ["Fiction", "History"],
      },
    ].filter((r) => r.authors.some((a) => a.name.includes(query))),
};

if (import.meta.main) {
  const fontes: FonteDeLivros[] = [
    new CatalogoLocal(carregarBiblioteca().livros),
    new CatalogoNacionalAdapter(clienteFalso),
  ];
  for (const livro of fontes.flatMap((f) => f.procurar("Saramago"))) {
    console.log(`${livro.id} ${livro.titulo} (${livro.ano}, ${livro.genero})`);
  }
}
