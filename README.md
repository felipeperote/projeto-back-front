# Projeto Backend + Frontend (NestJS + HTML/CSS/JS)

Aplicação full-stack desenvolvida para a atividade prática da disciplina, composta por uma API REST em **NestJS** com persistência em arquivos JSON e uma interface web em **HTML, CSS e JavaScript puro** conectada à API.

## Estrutura do Projeto

- `backend/`: API REST em NestJS com os módulos `tasks` e `sensores`, persistindo os dados em `backend/data/tasks.json` e `backend/data/sensores.json`.
- `frontend/`: Interface web (`index.html`, `styles.css`, `app.js`) que consome todas as rotas HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).

## Rotas Disponíveis

| Módulo | Método | Rota | Descrição |
| :--- | :--- | :--- | :--- |
| **Tasks** | `GET` | `/tasks` | Lista todas as tarefas |
| **Tasks** | `GET` | `/tasks/:id` | Busca uma tarefa por ID |
| **Tasks** | `POST` | `/tasks` | Cria uma nova tarefa |
| **Tasks** | `PUT` | `/tasks/:id` | Atualiza todos os dados de uma tarefa |
| **Tasks** | `PATCH` | `/tasks/:id` | Atualiza parcialmente uma tarefa |
| **Tasks** | `DELETE` | `/tasks/:id` | Remove uma tarefa |
| **Sensores** | `GET` | `/sensores` | Lista todos os sensores |
| **Sensores** | `GET` | `/sensores/:id` | Busca um sensor por ID |
| **Sensores** | `POST` | `/sensores` | Cadastra um novo sensor |
| **Sensores** | `PUT` | `/sensores/:id` | Atualiza todos os dados de um sensor |
| **Sensores** | `PATCH` | `/sensores/:id` | Atualiza parcialmente um sensor |
| **Sensores** | `DELETE` | `/sensores/:id` | Remove um sensor |

## Como Executar

### 1. Backend
```bash
cd backend
npm install
npm run start:dev