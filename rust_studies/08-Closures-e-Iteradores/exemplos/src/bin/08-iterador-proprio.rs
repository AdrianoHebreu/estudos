// Módulo 08 · Exemplo 08: implementar Iterator para um tipo próprio
// Executar: cargo run --bin 08-iterador-proprio

// Divide um total em prestações; a última leva o resto dos cêntimos.
struct Prestacoes {
    base: u32,
    restante: u32,
    faltam: u32,
}

impl Prestacoes {
    fn new(total_cent: u32, numero: u32) -> Self {
        Prestacoes {
            base: total_cent / numero,
            restante: total_cent,
            faltam: numero,
        }
    }
}

impl Iterator for Prestacoes {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.faltam == 0 {
            return None;
        }
        let valor = if self.faltam == 1 {
            self.restante
        } else {
            self.base
        };
        self.restante -= valor;
        self.faltam -= 1;
        Some(valor)
    }
}

fn main() {
    // Conjunto de Panelas, 89,90 EUR, em 3 prestações.
    for (i, valor) in Prestacoes::new(8990, 3).enumerate() {
        println!("Prestação {}: {valor} cêntimos", i + 1);
    }
    // Ao implementar só next, ganhas todos os adaptadores e consumidores.
    let soma: u32 = Prestacoes::new(8990, 7).sum();
    let maior = Prestacoes::new(8990, 7).max();
    println!("7 prestações somam {soma}; a maior é {maior:?}");
}
