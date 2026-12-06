import axios, { AxiosProgressEvent } from 'axios';

import { BASE_PATH } from 'generics/constants';
import { ImportRecord } from 'app/models/import.model';
import auth from './auth.service';
import common from './common.service';

const upload_file = (kind: string, file: File, on_upload_progress: (event: AxiosProgressEvent) => void) => {
  if (!kind) {
    throw new Error('kind is undefined');
  }
  if (!file) {
    throw new Error('file is undefined');
  }

  const data = new FormData();
  data.append('file', file);

  return axios.create(auth.header()).post(`${BASE_PATH.APP}/v2/uploads/${kind}`, data, {
    onUploadProgress: on_upload_progress,
  });
};

const upload_database = (area_id: string, file: File, on_upload_progress: (event: AxiosProgressEvent) => void) => {
  if (!area_id) {
    throw new Error('area_id is undefined');
  }

  return upload_file(`database/${area_id}`, file, on_upload_progress);
};

const upload_project = (area_id: string, file: File, on_upload_progress: (event: AxiosProgressEvent) => void) => {
  if (!area_id) {
    throw new Error('area_id is undefined');
  }

  return upload_file(`project/${area_id}`, file, on_upload_progress);
};

const find_by_database = common.find_by<ImportRecord>(`${BASE_PATH.APP}/v2/uploads/database`);

const find_by_project = common.find_by<ImportRecord>(`${BASE_PATH.APP}/v2/uploads/project`);

const remove_database = common.remove(`${BASE_PATH.APP}/v2/uploads/database`);

export default {
  upload_database, upload_project, find_by_database, find_by_project, remove_database,
};
