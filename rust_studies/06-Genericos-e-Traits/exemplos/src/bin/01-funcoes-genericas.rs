// Módulo 06 · Exemplo 01: funções genéricas
// Executar: cargo run --bin 01-funcoes-genericas

// T é um parâmetro de tipo; o bound PartialOrd diz que T tem de saber comparar-se.
fn maior<T: PartialOrd>(lista: &[T]) -> Option<&T> {
    let mut maior = lista.first()?;
    for item in lista {
        if item > maior {
            maior = item;
        }
    }
    Some(maior)
}

// Copy permite devolver cópias dos valores em vez de referências.
fn pontas<T: Copy>(lista: &[T]) -> Option<(T, T)> {
    Some((*lista.first()?, *lista.last()?))
}

fn main() {
    let precos_cent = [1290, 1850, 2999, 4990, 1490];
    let nomes = ["Romance Policial", "Atlas Mundial", "Caneca de Cerâmica"];
    let iniciais = ['R', 'A', 'C'];
    let vazia: [u32; 0] = [];

    println!("Preço mais alto: {:?}", maior(&precos_cent));
    println!("Último nome por ordem alfabética: {:?}", maior(&nomes));
    println!("Maior inicial: {:?}", maior(&iniciais));
    println!("Lista vazia: {:?}", maior(&vazia));
    println!("Primeiro e último preço: {:?}", pontas(&precos_cent));
    println!("Com turbofish: {:?}", maior::<f64>(&[0.5, 2.5, 1.0]));
}
