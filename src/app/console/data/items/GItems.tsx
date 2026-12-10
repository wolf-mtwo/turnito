import React, { ChangeEvent, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Flex } from 'components/grids/v5';
import { PageHeader } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { load as load_settings } from 'app/slices/schedule/settings.slice';
import { load as load_specialties } from 'app/slices/schedule/specialties.slice';
import { load as load_services } from 'app/slices/schedule/services.slice';
import { load as load_collaborators } from 'app/slices/schedule/collaborators.slice';
import { load as load_clients } from 'app/slices/sales/clients.slice';
import { load as load_appointments } from 'app/slices/schedule/appointments.slice';

import { EXPORT_FILE_PREFIX, EXPORT_VERSION, ITEMS_HEADER } from '../constants';
import {
  DATA_KEYS, DATA_LABELS, DataKey, DataSnapshot,
  build_export, count_items, download_json, parse_import, write_snapshot,
} from '../data.functions';

import './GItems.scss';

type DataState = Record<DataKey, unknown>;

interface ImportMessage {
  type: 'success' | 'error';
  text: string;
}

const LOADERS = [load_settings, load_specialties, load_services, load_collaborators, load_clients, load_appointments];

const select_data = (state: DataState) => state;

const GItems = () => {
  const dispatch = useDispatch();
  const state = useSelector(select_data);
  const input_ref = useRef<HTMLInputElement>(null);
  const [message, set_message] = useState<ImportMessage | null>(null);

  const on_export_click = () => {
    const date = new Date().toISOString().slice(0, 10);
    download_json(`${EXPORT_FILE_PREFIX}-v${EXPORT_VERSION}-${date}.json`, build_export());
  };

  const on_import_click = () => {
    input_ref.current?.click();
  };

  const apply_import = (snapshot: DataSnapshot, version: number) => {
    write_snapshot(snapshot);
    LOADERS.forEach((loader) => dispatch(loader()));
    const summary = (Object.keys(snapshot) as DataKey[])
    .map((key) => `${DATA_LABELS[key]}: ${count_items(snapshot[key])}`)
    .join(', ');
    set_message({ type: 'success', text: `Datos importados (versión ${version}). ${summary}` });
  };

  const on_file_change = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // reset so choosing the same file again still fires change
    event.target.value = '';
    if (!file) return;
    try {
      const { snapshot, version } = parse_import(await file.text());
      if (!window.confirm('Los datos actuales serán reemplazados por los del archivo. ¿Continuar?')) return;
      apply_import(snapshot, version);
    } catch (error) {
      set_message({ type: 'error', text: error instanceof Error ? error.message : 'No se pudo leer el archivo' });
    }
  };

  const render_count = (key: DataKey) => (
    <li key={key}>{DATA_LABELS[key]}: {count_items(state[key])}</li>
  );

  return (
    <Flex class_name="text-separator">
      <PageHeader config={ITEMS_HEADER} />
      <Flex.Item>
        <div className="data-transfer">
          <div className="data-panel">
            <h3>Exportar</h3>
            <p>Descarga todos los datos en un archivo JSON.</p>
            <span className="version">{`Versión del formato: ${EXPORT_VERSION}`}</span>
            <ul>{DATA_KEYS.map(render_count)}</ul>
            <WButton variant="contained" on_click={on_export_click} label="Exportar JSON" />
          </div>
          <div className="data-panel">
            <h3>Importar</h3>
            <p>Carga un archivo JSON exportado. Reemplaza los datos actuales.</p>
            <span className="version">{`Admite archivos hasta la versión ${EXPORT_VERSION}`}</span>
            <input ref={input_ref} className="file-input" type="file" accept="application/json,.json" onChange={on_file_change} />
            <WButton variant="outlined" on_click={on_import_click} label="Importar JSON" />
            {message && <span className={`message ${message.type}`}>{message.text}</span>}
          </div>
        </div>
      </Flex.Item>
    </Flex>
  );
};

export { GItems };
