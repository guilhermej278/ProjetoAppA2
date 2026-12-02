import { IonButton, IonCheckbox, IonItem, IonLabel } from '@ionic/react';
import { CATEGORIAS, PRIORIDADES, rotuloDe } from '../constantes';

export default function ItemTarefa({ tarefa, aoAlternar, aoEditar }) {
  return (
    <IonItem className={tarefa.completed ? 'tarefa-concluida' : ''}>
      <IonCheckbox
        slot="start"
        checked={tarefa.completed}
        aria-label={tarefa.completed ? 'Marcar como pendente' : 'Concluir tarefa'}
        onIonChange={(e) => {
          if (e.detail.checked !== tarefa.completed) aoAlternar(tarefa.id, e.detail.checked);
        }}
      />
      <IonLabel className="ion-text-wrap">
        <h3>{tarefa.title}</h3>
        {tarefa.description && <p>{tarefa.description}</p>}
        <p>{rotuloDe(CATEGORIAS, tarefa.category)} · {rotuloDe(PRIORIDADES, tarefa.priority)}</p>
      </IonLabel>
      <IonButton slot="end" fill="clear" size="small" aria-label={`Editar ${tarefa.title}`} onClick={() => aoEditar(tarefa)}>
        Editar
      </IonButton>
    </IonItem>
  );
}
