# API Escola - Node.Js + Express
API REST simples para gerenciar alunos e professores

## Pré-requisitos
- Node.js instalado

## Como rodar

### Instalar dependências
```bash
npm i
```

### Iniciar o servidor
```bash
node index.js
```

### Acessar
Abra o navegador em: `http://localhost:3000´

## Endpoints

| Método | Endpoints | Descrição|
|--------|-----------|----------|
| GET | `/alunos` | Lista todos os alunos |
| GET | `/alunos/:id` | Busca um aluno específico |
| POST | `/alunos` | Cria um novo aluno |
| PUT | `/alunos/:id` | Atualiza um aluno |
| DELETE | `/alunos/:id` | Remove um aluno |

### Professores

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/professores` | Lista todos os professores |
| POST | `/professores` | Cria um novo professor |
| PUT | `/professores/:id` | Atualiza um professor |
| DELETE | `/professores/:id` | Deleta um professor |

## Tecnologias
- Node.Js
- Express

## Notas
- Os dados são armazenados em memória (reiniciar o servidor apaga tudo)

