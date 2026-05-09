# UserCRUD

Uma API RESTful para gerenciamento de usuários construída com Node.js, Express e PostgreSQL.

## Funcionalidades

- Operações de Criar, Ler, Atualizar e Deletar (CRUD) para usuários
- Validação de entrada com Joi
- Integração com banco de dados PostgreSQL
- CORS habilitado
- Middleware de tratamento de erros

## Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **PostgreSQL** - Banco de dados
- **Joi** - Validação de entrada
- **pg** - Cliente PostgreSQL

## Pré-requisitos

- Node.js (v14 ou superior)
- Banco de dados PostgreSQL
- npm ou yarn

## Instalação

1. Clone o repositório
```bash
git clone <url-do-repositório>
cd UserCRUD
```

2. Instale as dependências
```bash
npm install
```

3. Crie um arquivo `.env` com as seguintes variáveis:
```env
PORT=3000
DB_USER=seu_usuario
DB_HOST=localhost
DB_DATABASE=seu_banco
DB_PASSWORD=sua_senha
DB_PORT=5432
```

4. Execute a migração do banco de dados
```bash
node src/data/createUserTable.js
```

## Como Usar

Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O servidor será iniciado em http://localhost:3000

## Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/users` | Obter todos os usuários |
| GET | `/api/users/:id` | Obter usuário por ID |
| POST | `/api/users` | Criar um novo usuário |
| PUT | `/api/users/:id` | Atualizar um usuário |
| DELETE | `/api/users/:id` | Deletar um usuário |

### Corpo da Requisição (POST/PUT)

```json
{
  "name": "João Silva",
  "email": "joao@exemplo.com"
}
```

## Estrutura do Projeto

```
src/
├── config/
│   └── db.js              # Configuração do banco
├── controller/
│   └── userController.js  # Manipuladores de requisição
├── data/
│   ├── createUserTable.js # Script de criação de tabela
│   └── data.sql           # Schema SQL
├── middleware/
│   ├── errorHandler.js    # Tratamento de erros
│   └── inputValidation.js # Validação Joi
├── models/
│   └── userModel.js       # Consultas ao banco
├── routes/
│   └── userRoutes.js      # Definições de rotas
└── index.js               # Arquivo principal
```