//! IVA à taxa normal de Portugal continental (23 %).

pub const TAXA_NORMAL: u32 = 23;

/// Preço com IVA, arredondado ao cêntimo.
pub fn com_iva(cent: u32) -> u32 {
    let decimos = cent * (100 + TAXA_NORMAL) / 10; // em décimos de cêntimo
    super::arredondar_ao_centimo(decimos) // super: o módulo pai, calculo
}
