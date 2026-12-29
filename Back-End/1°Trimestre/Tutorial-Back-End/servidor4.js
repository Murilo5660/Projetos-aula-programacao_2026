const express = require('express');
const app = express();

// Rota Principal
app.get('/', (req, res) => {
  res.send(`
    <h1>Bem-vindo a Cantina Escolar!</h1>
    <p>Escolha uma opcao:
      <a href='/cardapio'>Cardapio</a> ou
      <a href='/pedido'>Pedido</a>
    </p>
  `);
});

// Rota de Cardapio
app.get('/cardapio', (req, res) => {
  res.send(`
    <h1>Menu da Cantina</h1>
    <ul>
      <li>Salgado Assado: R$ 5,00</li>
      <li>Suco de Laranja: R$ 4,00</li>
      <li>Fruta: R$ 2,00</li>
    </ul>
  `);
});

// Rota de Pedido
app.get('/pedido', (req, res) => {
  res.send("<h1>Pedido</h1><p>Sistema aguardando a escolha do aluno...</p>");
});

// Inicializacao do Servidor
app.listen(8080, () => console.log("Servidor ativo em http://localhost:8080"));
