import type { SalaryRecord } from '../data/salaryHelpers';

interface SalaryAccordionProps {
  title: string;
  records: SalaryRecord[];
  columns: string[];
  open: boolean;
  onToggle: () => void;
  targetGrade?: string;
}

export function SalaryAccordion({ title, records, columns, open, onToggle, targetGrade }: SalaryAccordionProps) {
  return (
    <div className="salary-accordion">
      <button
        className={`accordion-header${open ? ' open' : ''}`}
        onClick={onToggle}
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
                {records.map((rec) => {
                  const isTarget = rec['SYSTEM GRADE'] === targetGrade;
                  return (
                    <tr
                      key={rec['SYSTEM GRADE']}
                      id={`grade-row-${rec['SYSTEM GRADE'].replace(/[^a-zA-Z0-9]/g, '-')}`}
                      className={isTarget ? 'target-row' : undefined}
                    >
                      <td className="system-grade">{rec['SYSTEM GRADE']}</td>
                      {columns.map((col) => (
                        <td key={col}>{(rec as unknown as Record<string, string>)[col] ?? '—'}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
