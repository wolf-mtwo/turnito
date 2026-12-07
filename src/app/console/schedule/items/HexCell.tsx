import React from 'react';

import { AppointmentStatus } from 'app/models/appointments.model';

import { WeekDay, TimeSlot } from '../schedule.functions';

interface HexCellProps {
  day: WeekDay;
  slot: TimeSlot;
  class_name: string;
  count: number;
  status?: AppointmentStatus;
  client_name?: string;
  collaborator_name?: string;
  tooltip: string;
  on_click: (day: WeekDay, slot: TimeSlot) => void;
}

const HexCell = ({ day, slot, class_name, count, status, client_name, collaborator_name, tooltip, on_click }: HexCellProps) => {
  const on_hex_click = () => {
    on_click(day, slot);
  };

  const classes = [class_name, count > 0 ? 'busy' : '', count > 0 && status ? `status-${status}` : ''].filter(Boolean).join(' ');

  return (
    <div className={classes} title={tooltip} onClick={on_hex_click}>
      {count > 0 && (
        <div className="hex-content">
          <span className="hex-client">{client_name}</span>
          {collaborator_name && <span className="hex-collaborator">{collaborator_name}</span>}
          {count > 1 && <span className="hex-count">+{count - 1}</span>}
        </div>
      )}
    </div>
  );
};

export { HexCell };
