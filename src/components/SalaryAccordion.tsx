import { useState } from 'react';
import type { SalaryRecord } from '../data/salaryHelpers';

interface SalaryAccordionProps {
  title: string;
  records: SalaryRecord[];
  columns: string[];
  defaultOpen?: boolean;
}

export function SalaryAccordion({ title, records, columns, defaultOpen = false }: SalaryAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="salary-accordion">
      <button
        className={`accordion-header${open ? ' open' : ''}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="accordion-title">{title}</span>
        <span className="accordion-count">{records.length} grades</span>
        <span className="accordion-chevron">{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <div className="accordion-body">
          {records.length === 0 ? (
            <p className="no-data">No data available for this selection.</p>
          ) : (
            <table className="salary-table">
              <thead>
                <tr>
                  <th>System Grade</th>
                  {columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((rec) => (
                  <tr key={rec['SYSTEM GRADE']}>
                    <td className="system-grade">{rec['SYSTEM GRADE']}</td>
                    {columns.map((col) => (
                      <td key={col}>{(rec as unknown as Record<string, string>)[col] ?? '—'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
