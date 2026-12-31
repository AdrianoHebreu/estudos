"""Loja de treino: a mesma encomenda, a confiar no preço do cliente e a calculá-lo no servidor.

Correr:  python3 loja.py    (escuta só em 127.0.0.1:8090)
"""
import http.server
import json

PRECOS_CENT = {"caneca": 850, "livro": 2490}


def encomendar_fragil(pedido):
    return 200, {"artigo": pedido["artigo"], "total_cent": pedido["preco_cent"] * pedido["quantidade"]}


def encomendar(pedido):
    preco = PRECOS_CENT.get(pedido.get("artigo"))
    quantidade = pedido.get("quantidade")
    if preco is None or type(quantidade) is not int or not 1 <= quantidade <= 20:
        return 400, {"erro": "pedido inválido"}
    if pedido.get("preco_cent", preco) != preco:
        print(f"ALERTA preço alterado artigo={pedido['artigo']} recebido={pedido['preco_cent']}", flush=True)
    return 200, {"artigo": pedido["artigo"], "total_cent": preco * quantidade}


ROTAS = {"/fragil": encomendar_fragil, "/corrigida": encomendar}


class Loja(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        corpo = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        estado, resposta = ROTAS.get(self.path, lambda _: (404, {"erro": "não existe"}))(json.loads(corpo))
        dados = json.dumps(resposta, ensure_ascii=False).encode()
        self.send_response(estado)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(dados)))
        self.end_headers()
        self.wfile.write(dados)

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    http.server.HTTPServer(("127.0.0.1", 8090), Loja).serve_forever()
