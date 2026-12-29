from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return '<h1>Lanchonete</h1><a href="/cardapio">Cardápio</a> | <a href="/pedido">Pedido</a>'

@app.route("/cardapio")
def cardapio():
    return """
    <h1>Cardápio</h1>
    <ul>
        <li>Salgado Assado : R$ 5,00</li>
        <li>Suco de Laranja : R$ 4,00</li>
    </ul>
    """

@app.route("/pedido")
def pedido():
    return """
    <h1>Estado do Pedido</h1>
    <ul>
        <li>Salgado Assado : Entregue</li>
        <li>Suco de Laranja : Entregue</li>
    </ul>
    """

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080, debug=True)
