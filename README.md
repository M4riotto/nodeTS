<div align="center">

# NodeTS

**Uma API backend moderna, tipada e pronta para evoluir.**

Construída com Node.js, TypeScript e Fastify, com validação Zod, autenticação Better Auth, Prisma e PostgreSQL.

![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-5-000000?logo=fastify&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-7-4169E1?logo=postgresql&logoColor=white)

</div>

## Sobre o projeto

O **NodeTS** é uma API desenvolvida para servir como base de aplicações com Node.js e TypeScript. O Fastify cuida das rotas HTTP, o Zod valida e documenta os dados, e a autenticação e persistência ficam a cargo do Better Auth, Prisma e PostgreSQL.

A documentação interativa da API é disponibilizada com Scalar e OpenAPI, facilitando a exploração dos endpoints durante o desenvolvimento.

## Tecnologias

- **Node.js 22+** e **TypeScript** — runtime e tipagem estática.
- **Fastify 5** — servidor HTTP leve e extensível.
- **Zod 4** e `fastify-type-provider-zod` — validação e integração dos schemas com as rotas.
- **Swagger/OpenAPI** e **Scalar** — especificação e referência interativa da API.
- **Better Auth** — autenticação por e-mail e senha.
- **Prisma 7** com adapter PostgreSQL — acesso ao banco de dados.
- **pnpm** — gerenciamento de dependências.

## Requisitos

- Node.js **22 ou superior**
- [pnpm](https://pnpm.io/installation)
- PostgreSQL acessível pela aplicação

## Como começar

### 1. Instale as dependências

```bash
pnpm install
```

### 2. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3333
DATABASE_URL="postgresql://usuario:senha@localhost:5432/nodets?schema=public"
CORS_ORIGIN="http://localhost:3000"
BETTER_AUTH_SECRET="substitua-por-um-segredo-forte-com-pelo-menos-32-caracteres"
BETTER_AUTH_URL="http://localhost:3333"
```

Ajuste a URL do PostgreSQL, as credenciais e as origens para o seu ambiente. O endereço `http://localhost:3000` também está configurado como origem confiável no Better Auth em `src/lib/auth.ts`; se o frontend usar outra origem, atualize essa configuração.

### 3. Gere o cliente Prisma

```bash
pnpm exec prisma generate --config prisma7.config.ts
```

O cliente é gerado em `src/generated/prisma`, diretório ignorado pelo Git.

### 4. Prepare o banco de dados

Para criar a migração inicial e aplicá-la ao banco configurado:

```bash
pnpm exec prisma migrate dev --name init --config prisma7.config.ts
```

### 5. Inicie a API

```bash
pnpm dev
```

O servidor inicia em `http://localhost:3333` (ou na porta definida em `PORT`) e reinicia automaticamente quando os arquivos mudam.

## Endpoints disponíveis

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/` | Retorna uma mensagem de boas-vindas (`{ "message": "Hello World" }`). |
| `GET` / `POST` | `/api/auth/*` | Endpoints de autenticação gerenciados pelo Better Auth. |
| `GET` | `/docs` | Referência interativa da API com Scalar. |
| `GET` | `/swagger.json` | Especificação OpenAPI da API principal. |

A documentação de autenticação também é incluída na referência do Scalar por meio do schema OpenAPI do Better Auth.

### Teste rápido

```bash
curl http://localhost:3333/
```

Resposta esperada:

```json
{"message":"Hello World"}
```

## Estrutura do projeto

```text
.
├── prisma/
│   └── schema.prisma       # Modelos do banco de dados
├── src/
│   ├── index.ts            # Configuração do servidor, plugins e rotas
│   └── lib/
│       └── auth.ts         # Better Auth e conexão Prisma/PostgreSQL
├── prisma7.config.ts       # Configuração do Prisma
├── package.json
└── pnpm-lock.yaml
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `pnpm dev` | Executa a API em modo de desenvolvimento com reload automático. |

## Modelo de dados

O schema Prisma define os modelos `User`, `Session`, `Account` e `Verification`, usados para armazenar usuários, sessões, contas e verificações de autenticação.

## Licença

Este projeto está sob a licença **ISC**. Consulte o arquivo `package.json` para mais informações.
