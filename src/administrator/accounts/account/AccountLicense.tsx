import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import moment from 'moment';

import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';

import api from 'administrator/api/globals/v3';
import { toast } from 'generics/services/v4';
import { Flex, Container } from 'components/grids/v5';
import { FormLabels } from 'components/forms/v1';
import { ContentTitle, EmptyInfo } from 'components/titles/v3';
import { Area, AreaLicenses } from 'administrator/models/area.model';
import { AREA_LICENSE_TITLE } from '../account.constants';

const DATE_FORMAT = 'DD/MM/YYYY HH:mm';

const format_date = (date: string | null): string => {
  if (!date) {
    return '-';
  }
  return moment(date).format(DATE_FORMAT);
};

const AccountLicense = () => {
  const { area } = useSelector((state: any): { area: Area | null } => state.apps);
  const [item, set_item] = useState<AreaLicenses | null>(null);

  useEffect(() => {
    if (!area) {
      return;
    }
    set_item(null);
    api.areas.get_licenses(area._id)
    .then(({ data }) => set_item(data))
    .catch(toast.api_danger);
  }, [area]);

  if (!area) {
    return <EmptyInfo description="Selecciona un área para ver sus licencias" />;
  }

  if (!item) {
    return null;
  }

  const expired = !!item.expiration && moment(item.expiration).isBefore(moment());
  const licenses = [...item.licenses].sort((a, b) => moment(b.date).diff(moment(a.date)));

  return (
    <div className="text-separator">
      <ContentTitle config={AREA_LICENSE_TITLE} />
      <Container width="500px" height="auto">
        <FormLabels>
          <FormLabels.Field>
            <FormLabels.Label value="Área" />
            <FormLabels.Input value={item.name} />
          </FormLabels.Field>
          <FormLabels.Field>
            <FormLabels.Label value="Vencimiento" />
            <FormLabels.Input value={format_date(item.expiration)} />
          </FormLabels.Field>
          <FormLabels.Field>
            <FormLabels.Label value="Estado" />
            <FormLabels.Input
              value={(
                <Chip
                  size="small"
                  color={expired ? 'error' : 'success'}
                  label={expired ? 'Vencida' : 'Vigente'}
                />
              )}
            />
          </FormLabels.Field>
        </FormLabels>
        <Divider />
        {licenses.length === 0 && <EmptyInfo description="El área no tiene licencias registradas" />}
        {licenses.length > 0 && (
          <List>
            {licenses.map((license, index) => (
              <ListItem key={`${license.name}-${license.date}-${index}`} divider>
                <ListItemIcon><VerifiedOutlinedIcon color="primary" /></ListItemIcon>
                <ListItemText primary={license.name} secondary={format_date(license.date)} />
              </ListItem>
            ))}
          </List>
        )}
      </Container>
    </div>
  );
};

export { AccountLicense };
