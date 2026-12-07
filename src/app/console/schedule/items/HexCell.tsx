import React, { useEffect, useState } from 'react';

import { AppointmentStatus } from 'app/models/appointments.model';

import { WeekDay, TimeSlot } from '../schedule.functions';

interface HexEntry {
  status: AppointmentStatus;
  client_name: string;
  collaborator_name?: string;
}

interface HexCellProps {
  day: WeekDay;
  slot: TimeSlot;
  class_name: string;
  entries: HexEntry[];
  tooltip: string;
  on_click: (day: WeekDay, slot: TimeSlot) => void;
}

// time each appointment stays visible before the hexagon flips to the next one
const FLIP_INTERVAL = 3000;

const HexCell = ({ day, slot, class_name, entries, tooltip, on_click }: HexCellProps) => {
  const [index, set_index] = useState(0);
  const count = entries.length;

  useEffect(() => {
    if (count < 2) return undefined;
    const timer = window.setInterval(() => {
      set_index((current) => (current + 1) % count);
    }, FLIP_INTERVAL);
    return () => window.clearInterval(timer);
  }, [count]);

  const on_hex_click = () => {
    on_click(day, slot);
  };

  const entry = entries[index % (count || 1)];
  const classes = [
    class_name,
    entry ? 'busy' : '',
    entry ? `status-${entry.status}` : '',
    count > 1 ? 'flipping' : '',
  ].filter(Boolean).join(' ');

  // re-keying the hexagon restarts the flip animation on every change
  return (
    <div key={index} className={classes} title={tooltip} onClick={on_hex_click}>
      {entry && (
        <div className="hex-content">
          <span className="hex-client">{entry.client_name}</span>
          {entry.collaborator_name && <span className="hex-collaborator">{entry.collaborator_name}</span>}
          {count > 1 && <span className="hex-count">+{count - 1}</span>}
        </div>
      )}
    </div>
  );
};

export { HexCell };
export type { HexEntry };
