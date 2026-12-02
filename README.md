# Sistema de Empréstimo de Equipamentos

Sistema web para gerenciamento de equipamentos, colaboradores e empréstimos, desenvolvido com **Java, Spring Boot, React e JavaScript**.

O projeto permite cadastrar e consultar equipamentos e colaboradores, controlar empréstimos, acompanhar prazos de devolução e registrar devoluções.

## Tecnologias utilizadas

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Maven
- API REST

### Frontend
- React
- JavaScript
- Vite
- CSS
- Lucide React

## Funcionalidades

### Equipamentos
- Cadastro de equipamentos.
- Listagem de equipamentos.
- Edição de equipamentos.
- Exclusão de equipamentos.
- Pesquisa por nome e patrimônio.
- Filtro por tipo e disponibilidade.
- Controle de disponibilidade.

### Colaboradores
- Cadastro de colaboradores.
- Listagem de colaboradores.
- Consulta de colaboradores.
- Campos: nome, e-mail e cargo.
- Validação de e-mail único no banco de dados.

### Empréstimos
- Registro de empréstimos vinculados a equipamentos e colaboradores.
- Listagem de empréstimos.
- Identificação de empréstimos em andamento.
- Identificação de empréstimos atrasados.
- Registro de devolução.
- Filtro por status.
- Prazo de devolução calculado automaticamente em 14 dias.

## Acesso à API

**API publicada no Render:**

https://emprestimo-zxaz.onrender.com

## Rotas da API

### Equipamentos

| Método | Rota | Descrição |
|---|---|---|
| GET | `/equipamentos` | Lista equipamentos |
| GET | `/equipamentos/{id}` | Busca equipamento por ID |
| POST | `/equipamentos` | Cadastra equipamento |
| PUT | `/equipamentos/{id}` | Atualiza equipamento |
| DELETE | `/equipamentos/{id}` | Remove equipamento |

Parâmetros opcionais do GET:
- `tipo`: filtra pelo tipo do equipamento.
- `disponivel`: filtra pela disponibilidade.

Exemplo:

`/equipamentos?tipo=NOTEBOOK&disponivel=true`

### Colaboradores

| Método | Rota | Descrição |
|---|---|---|
| GET | `/colaboradores` | Lista colaboradores |
| GET | `/colaboradores/{id}` | Busca colaborador por ID |
| POST | `/colaboradores` | Cadastra colaborador |
| GET | `/colaboradores/{id}/emprestimos` | Lista empréstimos do colaborador |

### Empréstimos

| Método | Rota | Descrição |
|---|---|---|
| GET | `/emprestimos` | Lista empréstimos |
| GET | `/emprestimos/{id}` | Busca empréstimo por ID |
| POST | `/emprestimos` | Registra empréstimo |
| PUT | `/emprestimos/{id}/devolucao` | Registra devolução |

Parâmetros do cadastro:

- `equipamentoId`: identificador do equipamento.
- `colaboradorId`: identificador do colaborador.

Exemplo:

`POST /emprestimos?equipamentoId=1&colaboradorId=1`

Filtro de empréstimos atrasados:

`GET /emprestimos?atrasados=true`

## Como executar o projeto localmente

### 1. Pré-requisitos

- Java instalado.
- Node.js e npm instalados.
- Git instalado.

### 2. Clonar o repositório

```bash
git clone https://github.com/Tainara19631/emprestimo
cd emprestimo
```

### 3. Executar o backend

Na pasta raiz do projeto:

```bash
.\mvnw.cmd spring-boot:run
```

O backend ficará disponível localmente em:

`http://localhost:8080`

### 4. Executar o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

O frontend ficará disponível em:

`http://localhost:5173`


## Regras de negócio

As regras de negócio R1 a R10 foram revisadas e conferidas no backend conforme o plano de testes do projeto.

Entre os comportamentos contemplados estão:
- Unicidade do patrimônio dos equipamentos.
- Unicidade do e-mail dos colaboradores.
- Controle de disponibilidade dos equipamentos.
- Registro de empréstimos e devoluções.
- Definição do prazo de devolução de 14 dias.
- Identificação de empréstimos atrasados.
- Proteção do histórico de empréstimos.
- Impedimento de novos empréstimos em situações não permitidas pelas regras de negócio.

## Testes

Os testes unitários da Parte 3 foram executados e conferidos, com resultados aprovados.

Para executar novamente os testes do backend:

```bash
.\mvnw.cmd test
```

Para verificar a compilação do frontend:

```bash
cd frontend
npm run build
```

```bash
.\mvnw.cmd test
```

Para verificar a compilação do frontend:

```bash
cd frontend
npm run build
```

## Deploy

O backend está hospedado na plataforma Render:

https://emprestimo-zxaz.onrender.com

## Interface do sistema

O sistema possui:
- Dashboard com indicadores.
- Menu lateral de navegação.
- Tela de equipamentos.
- Tela de colaboradores.
- Tela de empréstimos.
- Formulários em janelas modais.
- Filtros e tabelas para visualização dos dados.

## Autoria

Projeto desenvolvido como parte de uma atividade prática de desenvolvimento de software.