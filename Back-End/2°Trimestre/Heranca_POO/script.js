class Veiculo {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
  }
  
  acelerar() {
    console.log(`O ${this.modelo} da ${this.marca} está acelerando!`);
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, quantidadeDePortas) {
    super(marca, modelo);
    this.quantidadeDePortas = quantidadeDePortas;
  }
  
  mostrarPortas() {
    console.log(`Seu ${this.modelo} possui ${this.quantidadeDePortas} portas.`);
  }
  
  abrirPortaMalas() {
      console.log(`Porta-malas do ${this.modelo} aberto!`);
  }
  
  fecharPortaMalas() {
      console.log(`Porta-malas do ${this.modelo} fechado!`);
  }
}

let meuCarro = new Carro("Volkswagen", "Gol", 4);

meuCarro.acelerar();
meuCarro.mostrarPortas();
meuCarro.abrirPortaMalas();
meuCarro.fecharPortaMalas();
