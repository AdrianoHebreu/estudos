// Módulo 14 · Exemplo 06: chamar a API do Windows (kernel32) com cfg(windows)
// Executar: cargo run --bin 06-ffi-windows

#[cfg(windows)]
#[link(name = "kernel32")]
unsafe extern "system" {
    safe fn GetCurrentProcessId() -> u32;
    safe fn GetTickCount64() -> u64;
}

#[cfg(windows)]
fn main() {
    let pid = GetCurrentProcessId();
    println!("PID pela kernel32: {pid}");
    println!("igual ao std::process::id()? {}", pid == std::process::id());
    let minutos = GetTickCount64() / 60_000;
    println!("o Windows está ligado há {minutos} minutos");
}

#[cfg(not(windows))]
fn main() {
    println!("este exemplo só funciona no Windows");
}
