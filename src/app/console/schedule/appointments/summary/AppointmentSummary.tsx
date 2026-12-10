import React from 'react';

import './AppointmentSummary.scss';

interface SummaryEntry {
  label: string;
  value: string | number;
}

interface AppointmentSummaryProps {
  entries: SummaryEntry[];
}

const AppointmentSummary = ({ entries }: AppointmentSummaryProps) => (
  <div className="appointment-summary">
    {entries.map((entry) => (
      <div key={entry.label} className="summary-item">
        <span className="summary-label">{entry.label}</span>
        <span className="summary-value">{entry.value}</span>
      </div>
    ))}
  </div>
);

export { AppointmentSummary };
export type { SummaryEntry };
