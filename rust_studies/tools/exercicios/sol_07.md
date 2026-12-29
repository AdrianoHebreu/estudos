### Exercício 25

Em maior_nome o resultado pode vir de a ou de b, por isso as duas entradas e a saída partilham `'a`. Em ultima_palavra há uma só referência de entrada, e a regra 2 da elisão dá à saída a lifetime dela.

    // A saída pode vir de a ou de b: as duas entradas e a saída partilham 'a.
    fn maior_nome<'a>(a: &'a str, b: &'a str) -> &'a str {
        if a.chars().count() >= b.chars().count() {
            a
        } else {
            b
        }
    }

    // Uma só referência de entrada: a elisão (regra 2) chega.
    fn ultima_palavra(texto: &str) -> &str {
        match texto.rsplit_once(' ') {
            Some((_, ultima)) => ultima,
            None => texto,
        }
    }

    fn main() {
        let a = String::from("Conjunto de Panelas");
        let b = String::from("Candeeiro de Mesa");
        println!("Maior: {}", maior_nome(&a, &b));
        println!("Última palavra: {}", ultima_palavra(&a));
        println!("Última palavra: {}", ultima_palavra("Atlas"));
    }

A saída:

    Maior: Conjunto de Panelas
    Última palavra: Panelas
    Última palavra: Atlas

**Critérios:** maior_nome tem `<'a>` e `'a` nas duas entradas e na saída; ultima_palavra não tem nenhuma lifetime escrita; o clippy não dá avisos (se anotasses ultima_palavra, dava needless_lifetimes).

### Exercício 26

A struct não copia nada: utilizador e dominio são fatias do texto original. O método devolve `&'a str` e não `&str`: assim o domínio pode viver mais do que o próprio Email. `Option::and_then` aplica analisar só quando há email.

    #[derive(Debug)]
    struct Email<'a> {
        utilizador: &'a str,
        dominio: &'a str,
    }

    impl<'a> Email<'a> {
        // Devolve uma fatia do texto original ('a), não do Email.
        fn dominio(&self) -> &'a str {
            self.dominio
        }
    }

    fn analisar(email: &str) -> Option<Email<'_>> {
        let (utilizador, dominio) = email.split_once('@')?;
        if utilizador.is_empty() || !dominio.contains('.') {
            return None;
        }
        Some(Email {
            utilizador,
            dominio,
        })
    }

    fn main() {
        let clientes = [
            ("Ana Ribeiro", Some("ana.ribeiro@exemplo.pt")),
            ("Bruno Costa", Some("bruno.costa@exemplo.pt")),
            ("Hugo Teixeira", None),
            ("Teste", Some("sem-arroba.pt")),
        ];
        for (nome, email) in clientes {
            match email.and_then(analisar) {
                Some(e) => println!("{nome}: {} em {}", e.utilizador, e.dominio()),
                None => println!("{nome}: sem email válido"),
            }
        }
        println!("{:?}", analisar("eva.martins@exemplo.pt"));
    }

A saída:

    Ana Ribeiro: ana.ribeiro em exemplo.pt
    Bruno Costa: bruno.costa em exemplo.pt
    Hugo Teixeira: sem email válido
    Teste: sem email válido
    Some(Email { utilizador: "eva.martins", dominio: "exemplo.pt" })

**Critérios:** a struct tem `<'a>` e campos `&'a str`; analisar devolve `Option<Email<'_>>` e não cria nenhuma String; o cliente sem email e o email sem @ dão a mesma mensagem, sem pânico.

### Exercício 27

Só `produtos` leva `'a`; o termo fica com uma lifetime própria (elidida), por isso pode morrer antes do resultado. O ciclo guarda o melhor até agora numa `Option<&Produto>`.

    #[derive(Debug, PartialEq)]
    struct Produto {
        nome: String,
        preco_cent: u32,
    }

    // O resultado aponta para dentro de `produtos`; o termo só é lido.
    fn mais_barato_com<'a>(produtos: &'a [Produto], termo: &str) -> Option<&'a Produto> {
        let termo = termo.to_lowercase();
        let mut melhor: Option<&Produto> = None;
        for p in produtos {
            if !p.nome.to_lowercase().contains(&termo) {
                continue;
            }
            match melhor {
                Some(m) if m.preco_cent <= p.preco_cent => {}
                _ => melhor = Some(p),
            }
        }
        melhor
    }

    fn catalogo() -> Vec<Produto> {
        let dados = [
            ("Atlas Mundial", 2999),
            ("Romance Policial", 1290),
            ("Livro de Receitas", 1850),
            ("Teclado Mecânico", 7900),
        ];
        let mut produtos = Vec::new();
        for (nome, preco_cent) in dados {
            produtos.push(Produto {
                nome: nome.to_string(),
                preco_cent,
            });
        }
        produtos
    }

    fn main() {
        let produtos = catalogo();
        let encontrado;
        {
            let termo = String::from("AL");
            encontrado = mais_barato_com(&produtos, &termo);
        } // termo morre aqui; encontrado continua válido
        println!("{encontrado:?}");
        println!("{:?}", mais_barato_com(&produtos, "teclado"));
        println!("{:?}", mais_barato_com(&produtos, "panela"));
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn escolhe_o_mais_barato_sem_distinguir_maiusculas() {
            let produtos = catalogo();
            let p = mais_barato_com(&produtos, "al").unwrap();
            assert_eq!(p.nome, "Romance Policial");
        }

        #[test]
        fn devolve_none_quando_nao_existe() {
            let produtos = catalogo();
            assert_eq!(mais_barato_com(&produtos, "panela"), None);
        }

        #[test]
        fn resultado_sobrevive_ao_termo() {
            let produtos = catalogo();
            let p = {
                let termo = String::from("mec");
                mais_barato_com(&produtos, &termo)
            };
            assert_eq!(p.unwrap().preco_cent, 7900);
        }
    }

A saída de cargo run:

    Some(Produto { nome: "Romance Policial", preco_cent: 1290 })
    Some(Produto { nome: "Teclado Mecânico", preco_cent: 7900 })
    None

E a de cargo test --bin ex27:

    running 3 tests
    test testes::devolve_none_quando_nao_existe ... ok
    test testes::resultado_sobrevive_ao_termo ... ok
    test testes::escolhe_o_mais_barato_sem_distinguir_maiusculas ... ok

    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** a assinatura é `fn mais_barato_com<'a>(produtos: &'a [Produto], termo: &str) -> Option<&'a Produto>`; se pusesses `'a` também no termo, o main e o terceiro teste deixavam de compilar (E0597); os três testes passam.

### Exercício 28

O tipo `&[&str]` tem duas lifetimes: a do empréstimo da slice e a dos textos lá dentro. Sem anotações, o compilador responde com E0106 (the signature does not say which one of nomes's 2 lifetimes it is borrowed from). Pondo `'a` só nos textos, o índice pode sobreviver ao `Vec`. A função que lê o ficheiro não pode devolver `&str`, porque o texto lido morre no fim dela (seria o E0515): copia tudo para `String`.

    use std::collections::BTreeMap;
    use std::fs;

    // Duas lifetimes de entrada: a da slice (curta) e a dos textos ('a).
    // O índice só depende dos textos, por isso só eles levam 'a.
    fn indice<'a>(nomes: &[&'a str]) -> BTreeMap<&'a str, Vec<&'a str>> {
        let mut mapa: BTreeMap<&str, Vec<&str>> = BTreeMap::new();
        for &nome in nomes {
            for palavra in nome.split(' ') {
                if palavra.chars().count() > 3 {
                    mapa.entry(palavra).or_default().push(nome);
                }
            }
        }
        mapa
    }

    // Lê o ficheiro dentro da função: tem de devolver dados próprios.
    fn indice_do_ficheiro(caminho: &str) -> BTreeMap<String, Vec<String>> {
        let texto = fs::read_to_string(caminho).expect("não consegui ler o ficheiro");
        let mut nomes = Vec::new();
        for linha in texto.lines().skip(1) {
            if let Some(nome) = linha.split(',').nth(1) {
                nomes.push(nome);
            }
        }
        let mut proprio = BTreeMap::new();
        for (palavra, lista) in indice(&nomes) {
            let mut copia = Vec::new();
            for nome in lista {
                copia.push(nome.to_string());
            }
            proprio.insert(palavra.to_string(), copia);
        }
        proprio
    }

    fn main() {
        let texto = String::from("Livro de Receitas\nConjunto de Panelas\nLivro Infantil");
        let idx;
        {
            let nomes: Vec<&str> = texto.lines().collect();
            idx = indice(&nomes);
        } // nomes (o Vec) morre aqui; idx aponta para `texto`, que continua vivo
        println!("{idx:?}");

        let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/produtos.csv");
        let do_ficheiro = indice_do_ficheiro(caminho);
        println!("{} palavras no índice do ficheiro", do_ficheiro.len());
        println!("Mesa: {:?}", do_ficheiro.get("Mesa"));
    }

A saída:

    {"Conjunto": ["Conjunto de Panelas"], "Infantil": ["Livro Infantil"], "Livro": ["Livro de Receitas", "Livro Infantil"], "Panelas": ["Conjunto de Panelas"], "Receitas": ["Livro de Receitas"]}
    20 palavras no índice do ficheiro
    Mesa: Some(["Candeeiro de Mesa"])

**Critérios:** `fn indice<'a>(nomes: &[&'a str]) -> BTreeMap<&'a str, Vec<&'a str>>` (a slice não leva `'a`); o índice é usado depois de o Vec ser destruído; indice_do_ficheiro devolve só dados próprios e reutiliza indice.
