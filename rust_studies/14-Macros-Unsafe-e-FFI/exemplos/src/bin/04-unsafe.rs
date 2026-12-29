// Módulo 14 · Exemplo 04: ponteiros crus, unsafe fn e abstrações seguras
// Executar: cargo run --bin 04-unsafe

use std::slice;

static mut VISITAS: u32 = 0;

/// Devolve o preço na posição `i` sem verificar os limites.
///
/// # Safety
///
/// `i` tem de ser menor do que `precos.len()`.
unsafe fn preco_sem_verificar(precos: &[u32], i: usize) -> u32 {
    // Edição 2024: mesmo dentro de uma unsafe fn, cada operação unsafe
    // precisa do seu bloco unsafe.
    unsafe { *precos.get_unchecked(i) }
}

// Uma função segura construída sobre código unsafe (como o split_at_mut da std).
fn dividir(v: &mut [u32], meio: usize) -> (&mut [u32], &mut [u32]) {
    assert!(meio <= v.len(), "meio fora dos limites");
    let n = v.len();
    let p = v.as_mut_ptr();
    // SEGURANÇA: as duas partes não se sobrepõem e estão dentro de v.
    unsafe {
        (
            slice::from_raw_parts_mut(p, meio),
            slice::from_raw_parts_mut(p.add(meio), n - meio),
        )
    }
}

fn main() {
    // 1. Desreferenciar ponteiros crus.
    let mut stock = 40_u32;
    let leitura = &raw const stock;
    let escrita = &raw mut stock;
    unsafe {
        *escrita -= 5;
        println!("stock: {}", *leitura);
    }
    let precos = [1290_u32, 1850, 2999];
    let p = precos.as_ptr();
    println!("terceiro preço: {}", unsafe { *p.add(2) });

    // 2. Chamar uma função unsafe.
    println!("sem verificar: {}", unsafe {
        preco_sem_verificar(&precos, 1)
    });

    // 3. Alterar uma variável static mut.
    for _ in 0..3 {
        unsafe { VISITAS += 1 };
    }
    println!("visitas: {}", unsafe { VISITAS });

    // A abstração segura: quem chama não escreve unsafe.
    let mut totais = [4070, 6480, 4450, 8990];
    let (a, b) = dividir(&mut totais, 2);
    a[0] += 10;
    b[0] += 20;
    println!("totais: {totais:?}");
}
