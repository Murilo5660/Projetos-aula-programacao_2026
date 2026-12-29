from flask import Flask, jsonify

app = Flask(__name__)

# Rota Inicial do Servidor
@app.route('/')
def home():
    return "<h1>Servidor Online! Do Murilo</h1><p>Bem-vindo ao Backend.</p>"

# Rota 1: Informações do Aluno
@app.route('/info')
def info():
    return "<h1>Murilo Ferreira Stresser - Turma: 2° Técnico em Análise e Desenvolvimento de Sistemas</h1>" \

# Rota 2: Cálculo da Média
@app.route('/media/<int:n1>/<int:n2>')
def media(n1, n2):
    resultado = (n1 + n2) / 2

    if resultado >= 6:
        situacao = "Aprovado"
    else:
        situacao = "Reprovado"

    return f"Média: {resultado} - {situacao}"

# Rota 3: API do Sensor de Umidade
@app.route('/api/sensor')
def sensor():
    dados = {
        "sensor": "Sensor de Umidade da Horta",
        "valor_atual": 42.5,
        "unidade": "%"
    }

    return jsonify(dados)

# Inicialização do Servidor
if __name__ == '__main__':
    app.run(debug=True)