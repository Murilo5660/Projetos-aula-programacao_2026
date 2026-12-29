# 🎮 MídiaGamer BR

## Sobre o Projeto

O **MídiaGamer BR** é um projeto acadêmico de desenvolvimento de uma loja virtual de games, desenvolvido com o objetivo de simular uma plataforma de comercialização de jogos digitais e mídias físicas.

A aplicação apresenta um catálogo de jogos com informações sobre nome, preço, estoque, plataformas disponíveis, gênero e formato de comercialização. Também disponibiliza funcionalidades de pesquisa e carrinho de compras.

O projeto é dividido em duas partes principais: um Front-end responsável pela interface e interação com o usuário e um Back-end responsável pelo processamento das requisições e disponibilização dos dados por meio de uma API REST.

## Funcionalidades

- **Catálogo de jogos:** apresentação dos jogos disponíveis na loja.
- **Pesquisa de jogos:** busca de jogos no catálogo.
- **Informações dos produtos:** exibição de nome, preço, estoque, plataformas, gênero e formato.
- **Carrinho de compras:** funcionalidade para adicionar jogos ao carrinho.
- **API REST:** disponibilização dos dados do catálogo para consumo pelo Front-end.

## Tecnologias Utilizadas

### Front-end

- HTML5
- CSS3
- JavaScript

### Back-end

- Node.js
- TypeScript
- Express

## Estrutura do Projeto

```text
Loja_virtual_games/
├── backend/
│   ├── controller/
│   ├── model/
│   ├── routes/
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── index.ts
│   ├── package-lock.json
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── LICENSE
└── README.md
```

## API REST

O Back-end utiliza Node.js, TypeScript e Express para disponibilizar uma API REST, responsável por fornecer os dados dos jogos ao Front-end.

### Endpoints disponíveis

| Método HTTP | Rota | Descrição |
|---|---|---|
| GET | `/catalog` | Retorna todos os jogos disponíveis no catálogo. |

Os dados são armazenados temporariamente em arrays no próprio código, sem utilização de banco de dados.

## Instalação e Execução

### 1. Pré-requisitos

Antes de executar o projeto, é necessário instalar algumas ferramentas:

- **Node.js:** ambiente de execução utilizado pelo Back-end.
- **npm:** gerenciador de pacotes utilizado para instalar as dependências do projeto. Já acompanha a instalação do Node.js.
- **Visual Studio Code:** editor recomendado para trabalhar com o código.
- **Live Server ou Live Preview:** extensão do VS Code para executar o Front-end em um servidor local.

### 2. Instalação das ferramentas por sistema operacional

#### Windows

**Node.js e npm**

1. Acesse o site oficial do [Node.js](https://nodejs.org/).
2. Baixe a versão LTS disponível para Windows.
3. Execute o instalador e siga as instruções apresentadas.
4. Mantenha as opções padrão durante a instalação.
5. Após finalizar, abra o terminal (PowerShell ou CMD).

Verifique se a instalação foi realizada corretamente:

```bash
node -v
npm -v
```

**Visual Studio Code**

1. Acesse o [site oficial do VS Code](https://code.visualstudio.com/).
2. Baixe o instalador para Windows.
3. Execute o arquivo e siga as instruções de instalação.

#### Linux

**Node.js e npm**

Para distribuições baseadas em Debian, como Ubuntu e Linux Mint, abra o terminal e execute:

Atualize a lista de pacotes:

```bash
sudo apt update
```

Instale o Node.js e o npm:

```bash
sudo apt install nodejs npm
```

Verifique se a instalação foi realizada corretamente:

```bash
node -v
npm -v
```

**Visual Studio Code**

1. Acesse o [site oficial do VS Code](https://code.visualstudio.com/).
2. Baixe o pacote correspondente à sua distribuição Linux.
3. Siga as instruções de instalação disponibilizadas no site.

#### macOS

**Node.js e npm**

1. Acesse o site oficial do [Node.js](https://nodejs.org/).
2. Baixe a versão LTS para macOS.
3. Escolha o instalador compatível com a arquitetura do seu computador (Apple Silicon ou Intel).
4. Execute o instalador e siga as instruções apresentadas.

Verifique a instalação pelo Terminal:

```bash
node -v
npm -v
```

**Visual Studio Code**

1. Acesse o [site oficial do VS Code](https://code.visualstudio.com/).
2. Baixe a versão correspondente ao seu Mac.
3. Abra o arquivo baixado e siga as instruções de instalação.

### 3. Clonar o Repositório

Após instalar as ferramentas necessárias, abra o terminal e execute:

```bash
git clone https://github.com/caio180/Loja_virtual_games.git

cd Loja_virtual_games
```

### 4. Configurar o Back-end

Acesse a pasta do Back-end:

```bash
cd backend
```

Instale as dependências do projeto:

```bash
npm install
```

Esse comando instala as bibliotecas necessárias, incluindo o Express e as dependências de desenvolvimento configuradas no projeto.

**Configuração das variáveis de ambiente**

Crie um arquivo chamado `.env` dentro da pasta `backend`, utilizando o arquivo `.env.example` como referência.

O arquivo de exemplo contém as seguintes variáveis:

```env
PORT=x
URL_ORIGIN=x
```

Copie essas variáveis para o arquivo `.env` e substitua os valores de `x` pelas configurações correspondentes ao seu ambiente de execução.

**Inicialização do servidor**

Após configurar as dependências e as variáveis de ambiente, inicie o Back-end:

```bash
npm run dev
```

A API estará disponível no endereço e na porta configurados no arquivo `.env`.

### 5. Executar o Front-end

O Front-end pode ser executado por meio de duas extensões disponíveis no Visual Studio Code.

**Opção 1: Live Server**

1. Abra o Visual Studio Code.
2. Acesse a aba de extensões.
3. Pesquise por **Live Server** e instale a extensão.
4. Abra a pasta `frontend` no editor.
5. Localize o arquivo `index.html`.
6. Clique com o botão direito no arquivo.
7. Selecione **Open with Live Server**.

O projeto será aberto automaticamente no navegador, utilizando um servidor local.

**Opção 2: Live Preview**

1. Abra o Visual Studio Code.
2. Acesse a aba de extensões.
3. Pesquise por **Live Preview** e instale a extensão.
4. Abra a pasta `frontend` no editor.
5. Localize o arquivo `index.html`.
6. Clique com o botão direito no arquivo.
7. Selecione **Show Preview**.

O projeto será exibido em uma janela de visualização dentro do próprio VS Code. Também é possível abrir a visualização no navegador.

**Importante:** independentemente da opção escolhida, mantenha o Back-end em execução para que o Front-end consiga realizar as requisições à API. Configure a variável `URL_ORIGIN` de acordo com a origem utilizada pelo servidor local do Front-end.

## Suporte

Dúvidas na instalação ou execução do projeto?

Se tiver alguma dificuldade ou dúvida durante a instalação ou execução do projeto, entre em contato conosco pelo LinkedIn, disponível logo abaixo, para que possamos ajudar e esclarecer suas dúvidas.

## Desenvolvedores

**Caio Lima Viana**

<a href="https://www.linkedin.com/in/caio-lima-viana-004759397/" target="_blank">
  <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>
<a href="https://github.com/caio180" target="_blank">
  <img src="https://img.shields.io/badge/GitHub-000000?style=for-the-badge&logo=github&logoColor=white"/>
</a>

**Murilo Ferreira Stresser**

<a href="https://www.linkedin.com/in/murilo-ferreira-stresser-9328b5384/" target="_blank">
  <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>
<a href="https://github.com/Murilo5660" target="_blank">
  <img src="https://img.shields.io/badge/GitHub-000000?style=for-the-badge&logo=github&logoColor=white"/>
</a>