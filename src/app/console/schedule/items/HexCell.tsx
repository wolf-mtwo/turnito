import React from 'react';

import { WeekDay, TimeSlot } from '../schedule.functions';

interface HexCellProps {
  day: WeekDay;
  slot: TimeSlot;
  class_name: string;
  count: number;
  tooltip: string;
  on_click: (day: WeekDay, slot: TimeSlot) => void;
}

const HexCell = ({ day, slot, class_name, count, tooltip, on_click }: HexCellProps) => {
  const on_hex_click = () => {
    on_click(day, slot);
  };

  const classes = [class_name, count > 0 ? 'busy' : ''].filter(Boolean).join(' ');

  return (
    <div className={classes} title={tooltip} onClick={on_hex_click}>
      {count > 1 && <span className="hex-count">{count}</span>}
    </div>
  );
};

export { HexCell };
