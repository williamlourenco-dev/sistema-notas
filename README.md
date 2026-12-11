# Gerenciador de Notas de Texto

Aplicação web para gerenciamento de notas de texto com relacionamentos entre entidades desenvolvida com **Node.js**, **Express**, **Handlebars (hbs)**, **Bootstrap**, **Sequelize** e **MySQL**.

## Funcionalidades

- Listagem de notas na tela inicial (`/`)
- Criação de notas com associação a usuário e tags (`/nota/cria`)
- Consulta de detalhes da nota exibindo usuário e tags relacionados (`/nota/consulta/:id`)
- Edição de notas (`/nota/altera/:id`)
- Exclusão de notas (`/nota/deleta/:id`)
- Marcação de nota como lida ou não lida (`/nota/lida/:id` e `/nota/naolida/:id`)
- Povoamento inicial do banco de dados com usuários, notas e tags (`/nota/criadados`)
- Relatório dinâmico de dados cadastrados por usuário e por tag (`/nota/relatorio`)
- Página sobre o aplicativo (`/sobre`)

## Modelos e Relacionamentos

Definidos em `model/modelos.js`:

- **Usuario** (`1:N` com `Nota`): `id`, `nome`, `sobrenome` (opcional), `email`, com chave estrangeira obrigatória `usuario_id` em `Nota` (`ON DELETE CASCADE`, `ON UPDATE RESTRICT`).
- **Nota**: `id`, `titulo` (único), `texto`, `importancia`, `lida`.
- **Tag** (`N:N` com `Nota`): `id`, `tag` (única, até 32 caracteres), `cor` (opcional, até 16 caracteres), conectadas pela tabela intermediária `Nota_Tag` (`nota_id`, `tag_id`, `ON DELETE CASCADE`, `ON UPDATE RESTRICT`).

## Pré-requisitos

- [Node.js](https://nodejs.org/) (com `npm`)
- [MySQL](https://www.mysql.com/) em execução localmente

## Como clonar e rodar o projeto

1. **Clone o repositório**

   ```bash
   git clone <URL_DO_SEU_REPOSITORIO>
   cd <NOME_DA_PASTA_DO_PROJETO>
   ```

2. **Instale as dependências**

   ```bash
   npm install
   ```

3. **Crie o banco de dados no MySQL**

   Acesse o MySQL e crie a base de dados `notas`:

   ```sql
   CREATE DATABASE notas;
   ```

   > Caso já exista uma tabela `Nota` antiga com registros sem `usuario_id`, apague os dados ou remova a tabela `Nota` antes de sincronizar os novos relacionamentos.

4. **Verifique a configuração de conexão com o banco**

   Em `model/server.js`, a conexão está configurada com:

   - **Banco:** `notas`
   - **Usuário:** `root`
   - **Senha:** `12345678`
   - **Host:** `localhost`
   - **Dialeto:** `mysql`

   Caso o seu MySQL local utilize outro usuário, senha ou host, ajuste esses valores em `model/server.js`.

   > As tabelas são criadas/sincronizadas automaticamente pelo Sequelize (`sequelize.sync({ alter: true })` em `model/modelos.js`) ao iniciar a aplicação.

5. **Inicie a aplicação**

   ```bash
   npm start
   ```

6. **Acesse no navegador**

   Abra `http://localhost:3000` (porta padrão definida em `bin/www`, ou pela variável de ambiente `PORT`). No menu superior, utilize **Criar Dados** para inserir os registros iniciais de usuários, notas e tags.

## Estrutura principal

```text
├── app.js                  # Configuração do Express e rotas principais
├── bin/www                 # Ponto de entrada do servidor HTTP
├── controller/             # Controladores (controllerIndex.js, controllerNota.js)
├── model/                  # Conexão Sequelize (server.js) e modelos/relacionamentos (modelos.js)
├── public/                 # Arquivos estáticos (CSS/JS/Bootstrap)
├── routes/                 # Definição das rotas (rotasIndex.js, rotasNota.js)
├── views/                  # Templates Handlebars (.hbs)
└── package.json
```
