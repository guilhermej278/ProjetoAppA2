// Opções e funções auxiliares usadas em várias telas.

export const CATEGORIAS = [
  { value: 'work', label: 'Trabalho' },
  { value: 'study', label: 'Estudos' },
  { value: 'personal', label: 'Pessoal' },
];

export const PRIORIDADES = [
  { value: 'high', label: 'Alta' },
  { value: 'medium', label: 'Média' },
  { value: 'low', label: 'Baixa' },
];

export const rotuloDe = (opcoes, valor) =>
  opcoes.find((item) => item.value === valor)?.label ?? '';

// Pendentes primeiro; dentro de cada grupo, da prioridade mais alta para a mais baixa.
export function ordenarTarefas(tarefas) {
  const peso = { high: 0, medium: 1, low: 2 };
  return [...tarefas].sort((a, b) => {
    if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
    return (peso[a.priority] ?? 1) - (peso[b.priority] ?? 1);
  });
}

export const tarefasExemplo = [
  { id: 'sample-1', title: 'Finalizar atividade de programação', priority: 'high', category: 'study', completed: false },
  { id: 'sample-2', title: 'Revisar conteúdo da prova', priority: 'medium', category: 'study', completed: false },
  { id: 'sample-3', title: 'Organizar a semana', priority: 'low', category: 'personal', completed: false },
  { id: 'sample-4', title: 'Enviar relatório do projeto', priority: 'high', category: 'work', completed: true },
];
