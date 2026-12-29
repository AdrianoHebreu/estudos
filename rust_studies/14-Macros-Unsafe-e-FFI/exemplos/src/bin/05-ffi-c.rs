// Módulo 14 · Exemplo 05: chamar funções da biblioteca C (strlen, abs, qsort)
// Executar: cargo run --bin 05-ffi-c

use std::ffi::{CStr, CString, c_char, c_int, c_void};

// Edição 2024: o bloco extern tem de ser unsafe; quem o escreve garante
// que as assinaturas estão certas.
unsafe extern "C" {
    fn strlen(s: *const c_char) -> usize;
    pub safe fn abs(x: c_int) -> c_int; // marcada como segura: chama-se sem unsafe
    fn qsort(
        base: *mut c_void,
        n: usize,
        tamanho: usize,
        comparar: extern "C" fn(*const c_void, *const c_void) -> c_int,
    );
}

// Uma função Rust com a convenção de chamada de C, para o qsort chamar.
extern "C" fn comparar_u32(a: *const c_void, b: *const c_void) -> c_int {
    // SEGURANÇA: o qsort só passa ponteiros para elementos do array de u32.
    let (a, b) = unsafe { (*(a as *const u32), *(b as *const u32)) };
    a.cmp(&b) as c_int
}

fn main() {
    // CString: texto que acaba em \0, como o C espera.
    let nome = CString::new("Teclado Mecânico").expect("sem \\0 no meio");
    let bytes = unsafe { strlen(nome.as_ptr()) };
    println!(
        "strlen: {bytes} bytes, {} caracteres",
        "Teclado Mecânico".chars().count()
    );

    println!("abs(-1290) = {}", abs(-1290));

    let mut precos = [2999_u32, 1290, 8990, 650, 1850];
    unsafe {
        qsort(
            precos.as_mut_ptr().cast(),
            precos.len(),
            size_of::<u32>(),
            comparar_u32,
        );
    }
    println!("ordenado pelo qsort: {precos:?}");

    // CStr: uma string C emprestada; c"..." cria uma em tempo de compilação.
    let literal: &CStr = c"Atlas Mundial";
    println!(
        "{literal:?} tem {} bytes com o \\0",
        literal.to_bytes_with_nul().len()
    );
    let de_volta: &str = literal.to_str().expect("UTF-8 válido");
    println!("de volta a &str: {de_volta}");
}
