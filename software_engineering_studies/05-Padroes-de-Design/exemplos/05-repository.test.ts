// Módulo 05 · Exemplo 05: o mesmo contrato para as duas implementações
// Executar: bun test 05-Padroes-de-Design/exemplos
import { beforeEach, describe, expect, test } from "bun:test";
import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
import { CatalogoNacionalAdapter, clienteFalso } from "./03-adapter.ts";
import { ComRegisto, comCache } from "./04-decorator.ts";
import {
  type RepositorioDeEmprestimos,
  RepositorioEmLista,
  RepositorioEmMapa,
} from "./05-repository.ts";

describe.each([
  ["em lista", () => new RepositorioEmLista()],
  ["em mapa", () => new RepositorioEmMapa()],
])("Repository %s", (_nome, criar: () => RepositorioDeEmprestimos) => {
  let repo: RepositorioDeEmprestimos;

  beforeEach(() => {
    repo = criar();
    for (const e of carregarBiblioteca().emprestimos) repo.guardar(e);
  });

  test("encontra pelo identificador", () => {
    expect(repo.porId("P04")?.leitorId).toBe(5);
    expect(repo.porId("P99")).toBeUndefined();
  });

  test("lista só os empréstimos ativos do leitor", () => {
    expect(repo.ativosDoLeitor(1).map((e) => e.id)).toEqual(["P09"]);
  });

  test("mudar um objeto lido não muda o repositório", () => {
    const e = repo.porId("P07");
    if (e) e.dataLimite = "2027-01-02";
    expect(repo.porId("P07")?.dataLimite).toBe("2026-12-19");
  });

  test("guardar um id que já existe substitui", () => {
    const e = repo.porId("P07");
    if (e) repo.guardar({ ...e, dataDevolucao: "2026-12-15" });
    expect(repo.ativosDoLeitor(2)).toEqual([]);
  });
});

describe("Adapter e Decorator", () => {
  test("o adaptador traduz autores, ano e género", () => {
    const [livro] = new CatalogoNacionalAdapter(clienteFalso).procurar(
      "Saramago",
    );
    expect(livro).toEqual({
      id: "CN-0001",
      titulo: "O Ano da Morte de Ricardo Reis",
      autor: "José Saramago",
      ano: 1984,
      genero: "romance",
    });
  });

  test("a cache não repete a pesquisa, o registo vê todas", () => {
    let chamadas = 0;
    const linhas: string[] = [];
    const fonte = {
      procurar: () => {
        chamadas++;
        return [];
      },
    };
    const catalogo = new ComRegisto(comCache(fonte), (l) => linhas.push(l));
    catalogo.procurar("Eça");
    catalogo.procurar("EÇA");
    expect(chamadas).toBe(1);
    expect(linhas).toHaveLength(2);
  });
});
