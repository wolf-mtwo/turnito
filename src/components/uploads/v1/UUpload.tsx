import { ChangeEvent, useId, useState } from 'react';
import { AxiosProgressEvent, AxiosResponse } from 'axios';

import './UUpload.scss';

interface UUploadProps {
  label: string;
  description?: string;
  accept?: string;
  height?: string;
  on_upload: (file: File, on_upload_progress: (event: AxiosProgressEvent) => void) => Promise<AxiosResponse<any>>;
  on_success?: (data: any) => void;
  on_error?: (error: unknown) => void;
}

const UUpload = ({ label, description, accept, height = '200px', on_upload, on_success, on_error }: UUploadProps) => {
  const input_id = useId();
  const [file_name, set_file_name] = useState<string | null>(null);
  const [progress, set_progress] = useState<number | null>(null);

  const on_file_select = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    event.target.value = '';

    if (!file) return;

    set_file_name(file.name);
    set_progress(0);

    on_upload(file, (chunk: AxiosProgressEvent) => {
      set_progress(Math.round((100 * chunk.loaded) / (chunk.total || chunk.loaded)));
    })
    .then(({ data }) => {
      on_success?.(data);
    })
    .catch((error) => {
      set_file_name(null);
      on_error?.(error);
    })
    .finally(() => {
      set_progress(null);
    });
  };

  return (
    <label htmlFor={input_id} className="u-upload-tile" style={{ height }}>
      <input
        id={input_id}
        className="u-upload-input"
        type="file"
        accept={accept}
        onChange={on_file_select}
        disabled={progress !== null}
      />
      <div className="u-upload-content">
        <span className="u-upload-label">{label}</span>
        {description && <span className="u-upload-description">{description}</span>}
        {(file_name && progress === null) && <span className="u-upload-filename">{file_name}</span>}
      </div>
      {
        progress !== null && (
          <div className="u-upload-overlay">
            {`${progress}%`}
          </div>
        )
      }
    </label>
  );
};

export { UUpload };
