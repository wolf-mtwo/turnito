import { useState } from 'react';
import { Button, FormHelperText } from '@mui/material';

import api from 'administrator/api/accounts/v3';
import { useFormReducer } from 'generics/functions/forms/v2';
import { toast } from 'generics/services/v4';

import { ContentTitle } from 'components/titles/v3';
import { Flex, Container } from 'components/grids/v5';
import { WTextField } from 'components/forms/v3';
import { AREA_PASSWORD_TITLE } from '../account.constants';

const MIN_PASSWORD_LENGTH = 8;

interface PasswordForm {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

const INITIAL_FORM: PasswordForm = {
  current_password: '',
  new_password: '',
  confirm_password: '',
};

const get_error = (form: PasswordForm): string | null => {
  if (!form) {
    throw new Error('form is undefined');
  }
  if (form.new_password && form.new_password.length < MIN_PASSWORD_LENGTH) {
    return `La nueva contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`;
  }
  if (form.new_password && form.new_password === form.current_password) {
    return 'La nueva contraseña debe ser distinta a la actual';
  }
  if (form.confirm_password && form.confirm_password !== form.new_password) {
    return 'Las contraseñas no coinciden';
  }
  return null;
};

const AccountPassword = () => {
  const [saving, set_saving] = useState(false);
  const { item, set_item, on_string_change } = useFormReducer<PasswordForm>(INITIAL_FORM);

  const error = get_error(item);
  const is_complete = !!item.current_password && !!item.new_password && !!item.confirm_password;
  const can_submit = is_complete && !error && !saving;

  const on_submit = () => {
    set_saving(true);
    api.accounts.change_password(item.current_password, item.new_password)
    .then(() => {
      set_item(INITIAL_FORM);
      toast.success('se cambio la contraseña correctamente');
    })
    .catch(toast.api_danger)
    .finally(() => set_saving(false));
  };

  return (
    <div className="text-separator">
      <ContentTitle config={AREA_PASSWORD_TITLE} />
      <Container width="500px" height="auto">
        <Flex.Content>
          <WTextField type="password" name="current_password" label="Contraseña actual" value={item.current_password} onChange={on_string_change} />
          <WTextField type="password" name="new_password" label="Nueva contraseña" value={item.new_password} onChange={on_string_change} />
          <WTextField type="password" name="confirm_password" label="Confirmar nueva contraseña" value={item.confirm_password} onChange={on_string_change} />
          {error && <FormHelperText error>{error}</FormHelperText>}
        </Flex.Content>
        <Flex.Buttoms>
          <Button variant="contained" onClick={on_submit} disabled={!can_submit}>Cambiar contraseña</Button>
        </Flex.Buttoms>
      </Container>
    </div>
  );
};

export { AccountPassword };
