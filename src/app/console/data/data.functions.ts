import { storage } from 'generics/services/v4';

import { EXPORT_APP, EXPORT_VERSION } from './constants';

// every persisted store of the app, by its storage key
const DATA_KEYS = [
  's_settings',
  's_specialties',
  's_services',
  's_collaborators',
  's_clients',
  's_appointments',
] as const;

type DataKey = typeof DATA_KEYS[number];
type DataSnapshot = Partial<Record<DataKey, unknown>>;

interface ExportFile {
  app: string;
  version: number;
  exported_at: string;
  data: DataSnapshot;
}

const DATA_LABELS: Record<DataKey, string> = {
  s_settings: 'Configuración',
  s_specialties: 'Especialidades',
  s_services: 'Servicios',
  s_collaborators: 'Colaboradores',
  s_clients: 'Clientes',
  s_appointments: 'Citas',
};

const read_snapshot = (): DataSnapshot => DATA_KEYS.reduce<DataSnapshot>((snapshot, key) => {
  const value = storage.load(key);
  if (value !== null && value !== undefined) snapshot[key] = value;
  return snapshot;
}, {});

const build_export = (): ExportFile => ({
  app: EXPORT_APP,
  version: EXPORT_VERSION,
  exported_at: new Date().toISOString(),
  data: read_snapshot(),
});

const download_json = (file_name: string, content: unknown) => {
  const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = file_name;
  link.click();
  URL.revokeObjectURL(url);
};

const is_object = (value: unknown): value is Record<string, unknown> => (
  typeof value === 'object' && value !== null && !Array.isArray(value)
);

interface ImportResult {
  snapshot: DataSnapshot;
  version: number;
}

// files without a version come from before versioning, treated as version 1
const read_version = (parsed: Record<string, unknown>) => {
  if (parsed.version === undefined) return 1;
  const version = Number(parsed.version);
  if (!Number.isInteger(version) || version < 1) throw new Error('El archivo tiene una versión inválida');
  return version;
};

// accepts the export file, or a bare { s_clients: [...], ... } object
const parse_import = (text: string): ImportResult => {
  const parsed: unknown = JSON.parse(text);
  if (!is_object(parsed)) throw new Error('El archivo no contiene un objeto JSON');
  if (parsed.app !== undefined && parsed.app !== EXPORT_APP) throw new Error('El archivo no es una exportación de turnito');
  const version = read_version(parsed);
  if (version > EXPORT_VERSION) {
    throw new Error(`El archivo es de la versión ${version}, esta app solo admite hasta la versión ${EXPORT_VERSION}`);
  }
  const source = is_object(parsed.data) ? parsed.data : parsed;
  const snapshot = DATA_KEYS.reduce<DataSnapshot>((result, key) => {
    if (!(key in source)) return result;
    const value = source[key];
    const valid = key === 's_settings' ? is_object(value) : Array.isArray(value);
    if (!valid) throw new Error(`Formato inválido en "${DATA_LABELS[key]}"`);
    result[key] = value;
    return result;
  }, {});
  if (Object.keys(snapshot).length === 0) throw new Error('El archivo no contiene datos de turnito');
  return { snapshot, version };
};

const write_snapshot = (snapshot: DataSnapshot) => {
  (Object.keys(snapshot) as DataKey[]).forEach((key) => {
    storage.save(key, snapshot[key]);
  });
};

const count_items = (value: unknown) => (Array.isArray(value) ? value.length : 1);

export {
  DATA_KEYS,
  DATA_LABELS,
  build_export,
  count_items,
  download_json,
  parse_import,
  read_snapshot,
  write_snapshot,
};
export type { DataKey, DataSnapshot, ImportResult };
