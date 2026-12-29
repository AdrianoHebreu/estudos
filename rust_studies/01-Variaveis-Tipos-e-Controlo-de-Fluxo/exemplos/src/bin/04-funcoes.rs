// Módulo 01 · Exemplo 04: funções, expressões e instruções
// Executar: cargo run --bin 04-funcoes

fn total_linha(preco_cent: u32, quantidade: u32) -> u32 {
    preco_cent * quantidade // sem ponto e vírgula: é o valor devolvido
}

fn portes(total_cent: u32) -> u32 {
    if total_cent >= 5000 {
        return 0; // saída antecipada
    }
    399
}

fn mostrar_euros(cent: u32) {
    println!("{},{:02} EUR", cent / 100, cent % 100);
}

fn main() {
    let subtotal = total_linha(1290, 2) + total_linha(1490, 1);
    let envio = portes(subtotal);

    // Um bloco também é uma expressão: vale a sua última expressão.
    let total = {
        let soma = subtotal + envio;
        soma - soma % 10 // arredonda para baixo à dezena de cêntimos
    };

    mostrar_euros(subtotal);
    mostrar_euros(envio);
    mostrar_euros(total);
}
