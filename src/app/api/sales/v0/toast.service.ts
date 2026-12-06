import { store } from 'react-notifications-component';

const success = (message) => {
  store.addNotification({
    title: 'Sensores',
    message: message,
    type: 'success',
    insert: 'top',
    container: 'top-right',
    dismiss: {
      duration: 2000
    }
  });
};

const danger = ({ response }) => {
  store.addNotification({
    title: 'Sensores',
    message: response.data.message,
    type: 'danger',
    insert: 'top',
    container: 'top-right',
    dismiss: {
      duration: 2000
    }
  });
};

const warning = ({ response }) => {
  store.addNotification({
    title: 'Sensores',
    message: response.data.message,
    type: 'warning',
    insert: 'top',
    container: 'top-right',
    dismiss: {
      duration: 2000
    }
  });
};

const api_danger = ({ response }) => {
  store.addNotification({
    title: 'Sensores',
    message: response.data.message,
    type: 'danger',
    insert: 'top',
    container: 'top-right',
    dismiss: {
      duration: 2000
    }
  });
};

export default { success, danger, warning, api_danger };
