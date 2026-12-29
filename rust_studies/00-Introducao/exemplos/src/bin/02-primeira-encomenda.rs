// Módulo 00 · Exemplo 02: o total da encomenda 1 da loja
// Executar: cargo run --bin 02-primeira-encomenda

fn main() {
    // Preços em cêntimos: inteiros, sem erros de arredondamento.
    let romance_policial = 1290; // 12,90 EUR
    let carregador_usb_c = 1490; // 14,90 EUR

    let total = 2 * romance_policial + carregador_usb_c;
    let euros = total / 100;
    let centimos = total % 100;

    println!("Encomenda 1 da Ana Ribeiro");
    println!("2 x Romance Policial + 1 x Carregador USB-C");
    println!("Total: {euros},{centimos:02} EUR");
}
