// Módulo 08 · Exemplo 02: os traits Fn, FnMut e FnOnce
// Executar: cargo run --bin 02-fn-fnmut-fnonce

// Fn: pode ser chamada muitas vezes e só lê o que capturou.
fn aplicar_a_todos(precos: &[u32], regra: impl Fn(u32) -> u32) -> Vec<u32> {
    let mut novos = Vec::new();
    for &p in precos {
        novos.push(regra(p));
    }
    novos
}

// FnMut: pode ser chamada muitas vezes e altera o que capturou.
fn repetir(vezes: u32, mut acao: impl FnMut(u32)) {
    for i in 1..=vezes {
        acao(i);
    }
}

// FnOnce: só se pode chamar uma vez (pode consumir o que capturou).
fn executar_uma_vez(tarefa: impl FnOnce() -> String) -> String {
    tarefa()
}

fn main() {
    let desconto = 10;
    let precos = [1290, 2999, 4990];
    let com_desconto = aplicar_a_todos(&precos, |p| p - p * desconto / 100);
    println!("Com desconto: {com_desconto:?}");

    let mut registo = Vec::new();
    repetir(3, |i| registo.push(format!("linha {i}")));
    println!("Registo: {registo:?}");

    let nome = String::from("Hugo Teixeira");
    let relatorio = executar_uma_vez(move || nome + " (sem email)");
    println!("{relatorio}");

    // Uma função normal também serve onde se pede um Fn.
    fn arredondar(cent: u32) -> u32 {
        cent / 100 * 100
    }
    println!("Arredondados: {:?}", aplicar_a_todos(&precos, arredondar));
}
