import { IonButton, IonList, IonProgressBar } from '@ionic/react';
import ItemTarefa from '../componentes/ItemTarefa';
import { CATEGORIAS, ordenarTarefas } from '../constantes';

export default function Inicio({ tarefas, aoAlternar, aoEditar, aoVerTodas, aoAdicionar }) {
  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.completed).length;
  const proximas = ordenarTarefas(tarefas.filter((t) => !t.completed)).slice(0, 3);

  const porCategoria = CATEGORIAS
    .map((c) => `${c.label} ${tarefas.filter((t) => t.category === c.value).length}`)
    .join(' · ');

  return (
    <>
      <h1 className="nome-app">Gerenciador de tarefas</h1>
      <p className="resumo"><strong>{concluidas} de {total}</strong> tarefas concluídas</p>
      <IonProgressBar value={total ? concluidas / total : 0} />
      <p className="discreto">{total - concluidas} pendentes · {porCategoria}</p>

      <div className="linha titulo-secao">
        <h2>Pendentes</h2>
        <button className="link" type="button" onClick={aoVerTodas}>Ver todas</button>
      </div>

      {proximas.length > 0 ? (
        <IonList lines="full">
          {proximas.map((tarefa) => (
            <ItemTarefa key={tarefa.id} tarefa={tarefa} aoAlternar={aoAlternar} aoEditar={aoEditar} />
          ))}
        </IonList>
      ) : (
        <p className="vazio">Nenhuma tarefa pendente.</p>
      )}

      <IonButton className="botao-principal" expand="block" onClick={aoAdicionar}>
        Adicionar tarefa
      </IonButton>
    </>
  );
}
