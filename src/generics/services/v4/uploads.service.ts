import axios, { AxiosProgressEvent } from 'axios';

import { BASE_PATH } from 'generics/constants';
import auth from './auth.service';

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

export default { upload_file };
