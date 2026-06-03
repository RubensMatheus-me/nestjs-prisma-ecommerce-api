# 🛒 Shopping Cart API

API REST desenvolvida com NestJS, Prisma e PostgreSQL simulando um sistema de e-commerce com gerenciamento de usuários, produtos e carrinho de compras.

## 🚀 Tecnologias Utilizadas

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Node.js

---

## 📋 Funcionalidades

### 👤 Pessoas

- Criar pessoa
- Buscar pessoa por ID
- Listar pessoas
- Remover pessoa

### 📦 Produtos

- Criar produto
- Buscar produto por ID
- Listar produtos
- Atualizar produto
- Remover produto

### 🛒 Carrinho

- Um carrinho ativo por usuário
- Consulta detalhada do carrinho
- Cálculo automático do valor total
- Associação automática entre usuário e carrinho

### 🧾 Itens do Carrinho

- Adicionar produto ao carrinho
- Atualizar quantidade
- Remover item
- Controle de estoque automático
- Validação de estoque disponível

---

## 🗄️ Modelagem

```text
Person
 └── Cart
      └── CartItem
            └── Product
```

### Relacionamentos

- Pessoa → 1 Carrinho ativo
- Carrinho → N Itens
- Produto → N Itens de Carrinho

---

## ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/RubensMatheus-me/nestjs-prisma-ecommerce-api.git
```

Entre na pasta:

```bash
cd nestjs-prisma-ecommerce-api
```

Instale as dependências:

```bash
npm install
```

---

## 🔧 Configuração

Crie um arquivo `.env`:

```env
DATABASE_URL="postgresql://postgres:senha@localhost:5432/nest-crud"
PORT=3000
```

---

## 🗄️ Banco de Dados

Gerar o Prisma Client:

```bash
npx prisma generate
```

Executar migrations:

```bash
npx prisma migrate dev
```

Abrir Prisma Studio:

```bash
npx prisma studio
```

---

## ▶️ Executando o Projeto

Modo desenvolvimento:

```bash
npm run start:dev
```

Modo produção:

```bash
npm run start:prod
```

---

## 📡 Endpoints

### Pessoas

| Método | Endpoint |
|----------|----------|
| POST | /person |
| GET | /person |
| GET | /person/:id |
| DELETE | /person/:id |

---

### Produtos

| Método | Endpoint |
|----------|----------|
| POST | /product |
| GET | /product |
| GET | /product/:id |
| PATCH | /product/:id |
| DELETE | /product/:id |

---

### Carrinho

| Método | Endpoint |
|----------|----------|
| GET | /cart |
| GET | /cart/:id |
| POST | /cart |
| DELETE | /cart/:id |

---

### Itens do Carrinho

| Método | Endpoint |
|----------|----------|
| POST | /cart-item |
| PATCH | /cart-item/:id |
| DELETE | /cart-item/:id |

---

## 🧪 Exemplos de Requisições

### Criar Pessoa

```json
{
  "name": "Rubens Matheus",
  "email": "rubens@email.com"
}
```

### Criar Produto

```json
{
  "name": "Teclado Mecânico",
  "price": 199.90,
  "stock": 10
}
```

### Criar Carrinho

```json
{
  "personId": 1
}
```

### Adicionar Produto ao Carrinho

```json
{
  "personId": 1,
  "productId": 1,
  "quantity": 2
}
```

### Consultar Carrinho

**GET** `/cart/1`

```json
{
  "id": 1,
  "personId": 1,
  "createdAt": "2026-05-27T14:51:25.092Z",
  "person": {
    "id": 1,
    "name": "Rubens Matheus",
    "email": "rubens@email.com"
  },
  "items": [
    {
      "id": 1,
      "cartId": 1,
      "productId": 1,
      "quantity": 2,
      "product": {
        "id": 1,
        "name": "Teclado Mecânico",
        "price": 199.90
      }
    },
    {
      "id": 2,
      "cartId": 1,
      "productId": 2,
      "quantity": 1,
      "product": {
        "id": 2,
        "name": "Mouse Gamer RGB",
        "price": 129.50
      }
    }
  ],
  "total": 529.30
}
```

---
## 👨‍💻 Autor

Desenvolvido por Rubens Matheus Batista da Silva como projeto de estudo para aprofundamento em:

- NestJS
- Prisma ORM
- PostgreSQL
- Arquitetura Backend
- Regras de negócio para E-commerce

