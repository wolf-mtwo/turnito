import { types } from 'store/actions/settings/organizations.actions';
import { Organization } from 'administrator/models/organization.model';

interface OrganizationsState {
  organizations: Organization[];
}

interface OrganizationsAction {
  type: string;
  data: any;
}

const initial_state: OrganizationsState = {
  organizations: [],
};

const reducer = (state = initial_state, { type, data }: OrganizationsAction) => {
  switch (type) {
  case types.ORGANIZATIONS_SET: {
    return { ...state, organizations: [...data] };
  }
  case types.ORGANIZATIONS_SET_ONE: {
    return { ...state, organizations: [data, ...state.organizations] };
  }
  case types.ORGANIZATIONS_UPDATE: {
    const organizations = state.organizations.map((item) => (item._id === data._id ? { ...data } : item));
    return { ...state, organizations };
  }
  case types.ORGANIZATIONS_REMOVE: {
    const organizations = state.organizations.filter((item) => item._id !== data._id);
    return { ...state, organizations };
  }
  default:
    return state;
  }
};

export default reducer;
