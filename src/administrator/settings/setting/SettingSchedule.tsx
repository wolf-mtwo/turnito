import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';

import { toast } from 'generics/services/v4';
import { ContentTitle } from 'components/titles/v3';
import { Flex } from 'components/grids/v5';
import { WButton } from 'components/forms/v3';
import { WTextField, WTextFieldEvent } from 'components/forms/v4';
import { ScheduleSettings, update } from 'app/slices/schedule/settings.slice';
import { SCHEDULE_UPDATE_TITLE } from '../setting.constants';

import './SettingSchedule.scss';

const WEEK_DAYS = [
  { value: 1, label: 'Lun' },
  { value: 2, label: 'Mar' },
  { value: 3, label: 'Mié' },
  { value: 4, label: 'Jue' },
  { value: 5, label: 'Vie' },
  { value: 6, label: 'Sáb' },
  { value: 0, label: 'Dom' },
];

const SettingSchedule = () => {
  const dispatch = useDispatch();
  const s_settings = useSelector((state: any): ScheduleSettings => state.s_settings);
  const [item, set_item] = useState<ScheduleSettings>(s_settings);

  const on_start_hour_change = (event: WTextFieldEvent) => {
    set_item({ ...item, start_hour: event.target.value });
  };

  const on_gap_change = (event: WTextFieldEvent) => {
    set_item({ ...item, gap: Number(event.target.value) });
  };

  const on_day_hours_change = (event: WTextFieldEvent) => {
    set_item({ ...item, day_hours: Number(event.target.value) });
  };

  const on_work_days_change = (_event: React.MouseEvent<HTMLElement>, work_days: number[]) => {
    set_item({ ...item, work_days });
  };

  const on_update = () => {
    if (!item.start_hour) {
      toast.danger('la hora de inicio es requerida');
      return;
    }
    if (!item.gap || item.gap <= 0) {
      toast.danger('el intervalo debe ser mayor a 0');
      return;
    }
    if (!item.day_hours || item.day_hours <= 0 || item.day_hours > 24) {
      toast.danger('las horas laborales deben estar entre 1 y 24');
      return;
    }
    if (!item.work_days.length) {
      toast.danger('selecciona al menos un día laboral');
      return;
    }
    dispatch(update(item));
    toast.success('se actualizo correctamente');
  };

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={SCHEDULE_UPDATE_TITLE} />
      <Flex.Item>
        <Flex.Content>
          <div className="setting-schedule">
            <WTextField name="start_hour" label="Hora de inicio" type="time" value={item.start_hour} on_change={on_start_hour_change} />
            <WTextField name="gap" label="Intervalo (minutos)" type="number" value={String(item.gap)} on_change={on_gap_change} />
            <WTextField name="day_hours" label="Horas laborales por día" type="number" value={String(item.day_hours)} on_change={on_day_hours_change} />
            <div className="work-days">
              <label>Días laborales</label>
              <ToggleButtonGroup value={item.work_days} size="small" color="primary" onChange={on_work_days_change}>
                {WEEK_DAYS.map((day) => (
                  <ToggleButton key={day.value} value={day.value}>{day.label}</ToggleButton>
                ))}
              </ToggleButtonGroup>
            </div>
          </div>
        </Flex.Content>
        <Flex.Buttoms>
          <WButton variant="contained" on_click={on_update} label="Guardar horario" />
        </Flex.Buttoms>
      </Flex.Item>
    </Flex>
  );
};

export { SettingSchedule };
