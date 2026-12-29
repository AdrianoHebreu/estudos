// Módulo 07 · Exemplo 02: as regras de elisão
// Executar: cargo run --bin 02-elisao

// Regra 2: uma só referência de entrada, a saída recebe a lifetime dela.
// É o mesmo que fn primeira_palavra<'a>(texto: &'a str) -> &'a str.
fn primeira_palavra(texto: &str) -> &str {
    match texto.split_once(' ') {
        Some((palavra, _)) => palavra,
        None => texto,
    }
}

// Regra 1: cada referência de entrada recebe a sua lifetime; sem saída, chega.
fn conta_comuns(a: &str, b: &str) -> usize {
    let palavras_b: Vec<&str> = b.split(' ').collect();
    let mut n = 0;
    for palavra in a.split(' ') {
        if palavras_b.contains(&palavra) {
            n += 1;
        }
    }
    n
}

struct Cliente {
    nome: String,
    cidade: String,
}

impl Cliente {
    // Regra 3: com &self, a saída recebe a lifetime de self,
    // mesmo havendo outras referências de entrada (aqui, rotulo).
    fn apelido(&self, rotulo: &str) -> &str {
        print!("{rotulo}: ");
        match self.nome.rsplit_once(' ') {
            Some((_, apelido)) => apelido,
            None => &self.nome,
        }
    }
}

fn main() {
    println!("{}", primeira_palavra("Teclado Mecânico"));
    println!("{}", primeira_palavra("Atlas"));
    println!("{}", conta_comuns("Livro de Receitas", "Livro de Contas"));

    let ana = Cliente {
        nome: String::from("Ana Ribeiro"),
        cidade: String::from("Lisboa"),
    };
    println!("{} ({})", ana.apelido("Apelido"), ana.cidade);
}
