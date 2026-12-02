import { useState } from 'react';
import { IonButton, IonInput, IonSelect, IonSelectOption } from '@ionic/react';
import { CATEGORIAS, PRIORIDADES } from '../constantes';

// `tarefa` vem preenchida ao editar e nula ao criar uma tarefa nova.
export default function FormularioTarefa({ tarefa, aoSalvar, aoExcluir }) {
  const [formulario, setFormulario] = useState({
    title: tarefa?.title ?? '',
    category: tarefa?.category ?? 'personal',
    priority: tarefa?.priority ?? 'medium',
  });

  const alterar = (campo) => (e) => setFormulario((f) => ({ ...f, [campo]: e.detail.value ?? '' }));

  const enviar = (e) => {
    e.preventDefault();
    if (formulario.title.trim()) aoSalvar({ ...formulario, title: formulario.title.trim() });
  };

  return (
    <form className="formulario" onSubmit={enviar}>
      <IonInput
        label="Nome da tarefa"
        labelPlacement="stacked"
        fill="outline"
        value={formulario.title}
        maxlength={90}
        onIonInput={alterar('title')}
      />

      <IonSelect label="Categoria" labelPlacement="stacked" fill="outline" interface="popover"
        value={formulario.category} onIonChange={alterar('category')}>
        {CATEGORIAS.map((c) => <IonSelectOption key={c.value} value={c.value}>{c.label}</IonSelectOption>)}
      </IonSelect>

      <IonSelect label="Prioridade" labelPlacement="stacked" fill="outline" interface="popover"
        value={formulario.priority} onIonChange={alterar('priority')}>
        {PRIORIDADES.map((p) => <IonSelectOption key={p.value} value={p.value}>{p.label}</IonSelectOption>)}
      </IonSelect>

      <IonButton expand="block" type="submit" disabled={!formulario.title.trim()}>
        {tarefa ? 'Salvar' : 'Criar'}
      </IonButton>

      {tarefa && (
        <IonButton expand="block" fill="clear" color="medium" type="button" onClick={aoExcluir}>
          Excluir
        </IonButton>
      )}
    </form>
  );
}
