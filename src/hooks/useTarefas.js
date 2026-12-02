import { useEffect, useState } from 'react';
import { tarefasExemplo } from '../constantes';

// Mesma chave da versão anterior: as tarefas já salvas continuam aparecendo.
const CHAVE_ARMAZENAMENTO = 'organiza-tarefas-v1';

function carregarTarefas() {
  try {
    const salvas = JSON.parse(window.localStorage.getItem(CHAVE_ARMAZENAMENTO));
    if (Array.isArray(salvas)) {
      return salvas.map(({ date, ...tarefa }) => ({
        description: '',
        priority: 'medium',
        category: 'personal',
        ...tarefa,
        completed: Boolean(tarefa.completed),
      }));
    }
  } catch {
    // dados inválidos: usa as tarefas de exemplo
  }
  return tarefasExemplo;
}

export default function useTarefas() {
  const [tarefas, setTarefas] = useState(carregarTarefas);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(tarefas));
    } catch {
      // sem espaço ou localStorage bloqueado: segue sem salvar
    }
  }, [tarefas]);

  const adicionarTarefa = (dados) => {
    const id = globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}`;
    setTarefas((atuais) => [{ id, completed: false, ...dados }, ...atuais]);
  };

  const atualizarTarefa = (id, dados) =>
    setTarefas((atuais) => atuais.map((t) => (t.id === id ? { ...t, ...dados } : t)));

  const alternarTarefa = (id, completed) => atualizarTarefa(id, { completed });

  const excluirTarefa = (id) =>
    setTarefas((atuais) => atuais.filter((t) => t.id !== id));

  return { tarefas, adicionarTarefa, atualizarTarefa, alternarTarefa, excluirTarefa };
}
