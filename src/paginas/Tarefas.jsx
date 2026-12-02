import { useState } from 'react';
import { IonButton, IonLabel, IonList, IonSearchbar, IonSegment, IonSegmentButton } from '@ionic/react';
import ItemTarefa from '../componentes/ItemTarefa';
import { ordenarTarefas } from '../constantes';

export default function Tarefas({ tarefas, aoAlternar, aoEditar, aoAdicionar }) {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('all'); // all | pending | done

  const quantidadeConcluidas = tarefas.filter((t) => t.completed).length;
  const texto = busca.trim().toLocaleLowerCase('pt-BR');

  const visiveis = ordenarTarefas(
    tarefas.filter((t) => {
      const passaFiltro =
        filtro === 'all' || (filtro === 'done' ? t.completed : !t.completed);
      const passaBusca =
        !texto || `${t.title} ${t.description ?? ''}`.toLocaleLowerCase('pt-BR').includes(texto);
      return passaFiltro && passaBusca;
    }),
  );

  return (
    <>
      <IonSearchbar
        className="busca"
        placeholder="Buscar tarefa"
        value={busca}
        debounce={150}
        onIonInput={(e) => setBusca(e.detail.value ?? '')}
      />

      <IonSegment value={filtro} onIonChange={(e) => setFiltro(e.detail.value ?? 'all')}>
        <IonSegmentButton value="all"><IonLabel>Todas ({tarefas.length})</IonLabel></IonSegmentButton>
        <IonSegmentButton value="pending"><IonLabel>Pendentes ({tarefas.length - quantidadeConcluidas})</IonLabel></IonSegmentButton>
        <IonSegmentButton value="done"><IonLabel>Concluídas ({quantidadeConcluidas})</IonLabel></IonSegmentButton>
      </IonSegment>

      {visiveis.length > 0 ? (
        <IonList lines="full">
          {visiveis.map((tarefa) => (
            <ItemTarefa key={tarefa.id} tarefa={tarefa} aoAlternar={aoAlternar} aoEditar={aoEditar} />
          ))}
        </IonList>
      ) : (
        <div className="vazio">
          <p>Nenhuma tarefa encontrada.</p>
          {!busca && <IonButton onClick={aoAdicionar}>Criar tarefa</IonButton>}
        </div>
      )}
    </>
  );
}
