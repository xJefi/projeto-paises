# 🌍 Consulta de Países

Aplicação web desenvolvida em React que permite buscar, listar e visualizar detalhes de países utilizando uma API pública.

## 🚀 Funcionalidades

* 📋 Listagem de todos os países
* 🔍 Busca de países por nome
* 📄 Visualização de detalhes do país:

  * Nome
  * Capital
  * Região
  * Código FIFA
  * Bandeira
* 🔗 Navegação entre páginas com rotas dinâmicas
* ⚠️ Tratamento de loading e erros

## 🛠️ Tecnologias utilizadas

* React
* React Router DOM
* Axios
* JavaScript (ES6+)
* CSS

## 🌐 API utilizada

* https://restcountries.com/

## 📦 Instalação e execução

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
```

Acesse a pasta:

```bash
cd seu-repositorio
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

ou (caso use Create React App):

```bash
npm start
```

## 📁 Estrutura do projeto

```
src/
 ├── components/
 │    └── CountryCard.jsx
 ├── pages/
 │    ├── Home.jsx
 │    └── CountryDetails.jsx
 ├── App.jsx
 ├── App.css
 ├── index.css
 ├── styles.css
 └── main.jsx
```

## 🔄 Rotas da aplicação

* `/` → Página inicial com listagem e busca de países
* `/pais/:cca3` → Página de detalhes do país

## 📸 Funcionalidades principais

### 🔍 Busca de países

Permite buscar países pelo nome utilizando a API.

### 📄 Página de detalhes

Ao clicar em um país, o usuário é redirecionado para uma página com informações detalhadas.

## ⚠️ Tratamento de estados

* Loading durante requisições
* Mensagens de erro em caso de falha na API
* Mensagem quando nenhum país é encontrado