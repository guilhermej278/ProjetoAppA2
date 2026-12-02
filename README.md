# Organiza - Gerenciador de tarefas

Versão bem simples do gerenciador de tarefas, feita com **Ionic + React + Vite**. São 3 telas, visual em preto e branco.

## Telas

1. **Início:** quantidade de pendentes e concluídas e as 3 próximas tarefas pendentes.
2. **Tarefas:** lista completa com busca e filtros (todas, pendentes, concluídas).
3. **Nova tarefa:** criar e editar (nome, categoria e prioridade) e excluir ao editar.

## Funcionalidades

- Criar, editar e excluir tarefas (a exclusão pede confirmação).
- Marcar como concluída ou pendente.
- Buscar e filtrar.
- Salvamento automático no `localStorage` (mesma chave da versão anterior).

## Estrutura

```
src/
├── main.jsx              # entrada do app (IonApp + estilos)
├── App.jsx               # cabeçalho, navegação inferior e troca de telas
├── constantes.js         # categorias, prioridades, ordenação, tarefas de exemplo
├── hooks/useTarefas.js   # lista de tarefas + localStorage
├── componentes/ItemTarefa.jsx
├── paginas/
│   ├── Inicio.jsx
│   ├── Tarefas.jsx
│   └── FormularioTarefa.jsx
└── theme/variables.css, App.css
```

## Como executar

Requisitos: Node.js 20 ou superior e npm.

```bash
npm install
npm run dev
```

Acesse o endereço mostrado no terminal, normalmente `http://localhost:5173`.

Para gerar a versão de produção (pasta `dist/`):

```bash
npm run build
```
