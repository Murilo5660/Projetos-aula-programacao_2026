from flask import Flask

app = Flask(__name__)

# Rota principal
@app.route("/")
def hello():
    return "<h1>Servidor Python Ativo!</h1><p>O back-end funcionou no Replit.</p>"

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=8080)
