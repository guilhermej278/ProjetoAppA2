import { useState } from 'react';
import {
  IonButton, IonButtons, IonContent, IonFooter, IonHeader, IonIcon,
  IonPage, IonTitle, IonToolbar, useIonAlert,
} from '@ionic/react';
import { arrowBackOutline } from 'ionicons/icons';
import useTarefas from './hooks/useTarefas';
import Inicio from './paginas/Inicio';
import Tarefas from './paginas/Tarefas';
import FormularioTarefa from './paginas/FormularioTarefa';

export default function App() {
  const { tarefas, adicionarTarefa, atualizarTarefa, alternarTarefa, excluirTarefa } = useTarefas();
  const [tela, setTela] = useState('home'); // home | tasks | form
  const [editando, setEditando] = useState(null); // tarefa que está sendo editada
  const [mostrarAlerta] = useIonAlert();

  const irPara = (proxima) => {
    setEditando(null);
    setTela(proxima);
  };

  const editar = (tarefa) => {
    setEditando(tarefa);
    setTela('form');
  };

  const salvar = (dados) => {
    if (editando) atualizarTarefa(editando.id, dados);
    else adicionarTarefa(dados);
    irPara('tasks');
  };

  const excluir = () =>
    mostrarAlerta({
      header: 'Excluir tarefa?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Excluir', handler: () => { excluirTarefa(editando.id); irPara('tasks'); } },
      ],
    });

  const titulo = tela === 'home' ? 'Início'
    : tela === 'tasks' ? 'Tarefas'
    : editando ? 'Editar tarefa' : 'Nova tarefa';

  const itensNavegacao = [
    { id: 'home', label: 'Início' },
    { id: 'tasks', label: 'Tarefas' },
    { id: 'form', label: 'Criar' },
  ];

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          {tela === 'form' && (
            <IonButtons slot="start">
              <IonButton aria-label="Voltar" onClick={() => irPara('tasks')}>
                <IonIcon slot="icon-only" icon={arrowBackOutline} />
              </IonButton>
            </IonButtons>
          )}
          <IonTitle>{titulo}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="pagina">
          {tela === 'home' && (
            <Inicio
              tarefas={tarefas}
              aoAlternar={alternarTarefa}
              aoEditar={editar}
              aoVerTodas={() => irPara('tasks')}
              aoAdicionar={() => irPara('form')}
            />
          )}
          {tela === 'tasks' && (
            <Tarefas tarefas={tarefas} aoAlternar={alternarTarefa} aoEditar={editar} aoAdicionar={() => irPara('form')} />
          )}
          {tela === 'form' && (
            <FormularioTarefa key={editando?.id ?? 'new'} tarefa={editando} aoSalvar={salvar} aoExcluir={excluir} />
          )}
        </div>
      </IonContent>

      <IonFooter>
        <IonToolbar>
          <nav className="barra-navegacao">
            {itensNavegacao.map((item) => (
              <button key={item.id} type="button"
                className={tela === item.id ? 'ativo' : ''} onClick={() => irPara(item.id)}>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </IonToolbar>
      </IonFooter>
    </IonPage>
  );
}
