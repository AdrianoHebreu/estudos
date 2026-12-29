// Módulo 06 · Exemplo 02: structs genéricas e blocos impl
// Executar: cargo run --bin 02-structs-genericas

#[derive(Debug)]
struct Intervalo<T> {
    min: T,
    max: T,
}

// Métodos para qualquer T que saiba comparar-se.
impl<T: PartialOrd> Intervalo<T> {
    fn new(min: T, max: T) -> Self {
        Intervalo { min, max }
    }

    fn contem(&self, valor: &T) -> bool {
        &self.min <= valor && valor <= &self.max
    }
}

// Métodos só para Intervalo<u32>.
impl Intervalo<u32> {
    fn largura(&self) -> u32 {
        self.max - self.min
    }
}

fn main() {
    let precos: Intervalo<u32> = Intervalo::new(1000, 3000);
    let trimestre = Intervalo::new("2025-01-01", "2025-03-31");

    println!("{precos:?}");
    println!("1290 no intervalo? {}", precos.contem(&1290));
    println!("4990 no intervalo? {}", precos.contem(&4990));
    println!("Largura: {} cêntimos", precos.largura());
    println!("{trimestre:?}");
    println!(
        "2025-02-14 no 1.º trimestre? {}",
        trimestre.contem(&"2025-02-14")
    );
    println!(
        "2025-04-15 no 1.º trimestre? {}",
        trimestre.contem(&"2025-04-15")
    );
}
