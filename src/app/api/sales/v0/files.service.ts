import axios from 'axios';

import { BASE_PATH } from 'generics/constants';
import { header } from './auth.service';

const upload_images = (file, onUploadProgress) => {
  const data = new FormData();
  data.append('avatar', file);
  return axios.create(header()).post(`${BASE_PATH.FILES}/v1/assets/images`, data, {
    onUploadProgress,
  });
};

export default { upload_images };
