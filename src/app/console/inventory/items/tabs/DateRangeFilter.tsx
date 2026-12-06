import React, { ChangeEvent } from 'react';
import moment from 'moment';

import { Flex } from 'components/grids/v5';
import { WButton, WDateField } from 'components/forms/v3';

export interface DateRange {
  start_date: Date;
  end_date: Date;
}

type PresetKey = 'today' | 'yesterday' | 'previous' | '7_days' | '30_days' | 'week' | 'month';

interface DateRangeFilterProps {
  range: DateRange;
  on_change: (range: DateRange) => void;
  on_search: () => void;
}

const PRESETS: { key: PresetKey; label: string }[] = [
  { key: 'today', label: 'Hoy dia' },
  { key: 'yesterday', label: 'Ayer' },
  { key: 'previous', label: 'Dia anterior' },
  { key: '7_days', label: '7 dias' },
  { key: '30_days', label: '30 dias' },
  { key: 'week', label: 'Semana' },
  { key: 'month', label: 'Este mes' },
];

const get_preset_range = (key: PresetKey, range: DateRange): DateRange => {
  switch (key) {
  case 'today':
    return {
      start_date: moment().startOf('day').toDate(),
      end_date: moment().endOf('day').toDate(),
    };
  case 'yesterday':
    return {
      start_date: moment().startOf('day').subtract(1, 'days').toDate(),
      end_date: moment().endOf('day').subtract(1, 'days').toDate(),
    };
  case 'previous':
    return {
      start_date: moment(range.start_date).subtract(1, 'days').toDate(),
      end_date: moment(range.end_date).subtract(1, 'days').toDate(),
    };
  case '7_days':
    return {
      start_date: moment().startOf('day').subtract(6, 'days').toDate(),
      end_date: moment().endOf('day').toDate(),
    };
  case '30_days':
    return {
      start_date: moment().startOf('day').subtract(29, 'days').toDate(),
      end_date: moment().endOf('day').toDate(),
    };
  case 'week':
    return {
      start_date: moment().startOf('day').startOf('week').toDate(),
      end_date: moment().endOf('day').endOf('week').toDate(),
    };
  case 'month':
  default:
    return {
      start_date: moment().startOf('day').startOf('month').toDate(),
      end_date: moment().endOf('day').endOf('month').toDate(),
    };
  }
};

const DateRangeFilter = ({ range, on_change, on_search }: DateRangeFilterProps) => {
  const on_start_date_change = (event: ChangeEvent<HTMLInputElement>) => {
    on_change({ ...range, start_date: moment(event.target.value).startOf('day').toDate() });
  };

  const on_end_date_change = (event: ChangeEvent<HTMLInputElement>) => {
    on_change({ ...range, end_date: moment(event.target.value).endOf('day').toDate() });
  };

  const on_preset_click = (key: PresetKey) => {
    on_change(get_preset_range(key, range));
  };

  return (
    <Flex direction={Flex.V}>
      <Flex.End>
        <WButton variant="contained" on_click={on_search} label="Actualizar" />
        {PRESETS.map((preset) => (
          <WButton key={preset.key} variant="outlined" on_click={() => on_preset_click(preset.key)} label={preset.label} />
        ))}
      </Flex.End>
      <Flex direction={Flex.H}>
        <WDateField
          name="start_date"
          label="Desde"
          value={moment(range.start_date).format('YYYY-MM-DD')}
          onChange={on_start_date_change}
        />
        <WDateField
          name="end_date"
          label="Hasta"
          value={moment(range.end_date).format('YYYY-MM-DD')}
          onChange={on_end_date_change}
        />
      </Flex>
      <h4>{`${moment(range.start_date).format('MM/DD/YYYY')} - ${moment(range.end_date).format('MM/DD/YYYY')}`}</h4>
    </Flex>
  );
};

export { DateRangeFilter };
