"""Servidor HTTPS de treino: aceita qualquer POST e responde {"ok": true}."""
import http.server
import ssl


class Treino(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        self.rfile.read(int(self.headers.get("Content-Length", 0)))
        corpo = b'{"ok": true}'
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def log_message(self, *args):
        pass


contexto = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
contexto.load_cert_chain("cert.pem", "chave.pem")
servidor = http.server.HTTPServer(("127.0.0.1", 8443), Treino)
servidor.socket = contexto.wrap_socket(servidor.socket, server_side=True)
servidor.serve_forever()
