import { useState } from 'react';
import { SalaryAccordion } from '../components/SalaryAccordion';
import { getRecords, getUnionCompressed, ZONES, type Zone } from '../data/salaryHelpers';
import './SalaryRanges.css';

const ZONE_GRADE_COLS = ['Compa Ratio 85%', 'Compa Ratio 90%', 'Compa Ratio 100%', 'Compa Ratio 110%', 'Maximum'];
const UNION_COLS = ['Compa Ratio 95%', 'Compa Ratio 100%', 'Compa Ratio 110%', 'Maximum'];

const unionRecords = getUnionCompressed();

export function SalaryRanges() {
  const [zone, setZone] = useState<Zone>('1');

  return (
    <div className="salary-ranges-page">
      <div className="salary-header">
        <h2>2026 Salary Ranges</h2>
      </div>

      <div className="zone-selector">
        <span className="zone-label">Select Zone:</span>
        <div className="zone-radio-group">
          {ZONES.map((z) => (
            <label key={z} className={`zone-radio${zone === z ? ' selected' : ''}`}>
              <input
                type="radio"
                name="zone"
                value={z}
                checked={zone === z}
                onChange={() => setZone(z)}
              />
              Zone {z}
            </label>
          ))}
        </div>
      </div>

      <div className="accordions-section">
        <SalaryAccordion
          title="Tech"
          records={getRecords('TECH', zone)}
          columns={ZONE_GRADE_COLS}
          defaultOpen
        />
        <SalaryAccordion
          title="Sales"
          records={getRecords('SALES', zone)}
          columns={ZONE_GRADE_COLS}
        />
        <SalaryAccordion
          title="All"
          records={getRecords('ALL', zone)}
          columns={ZONE_GRADE_COLS}
        />
        <SalaryAccordion
          title="Union Compressed"
          records={unionRecords}
          columns={UNION_COLS}
        />
      </div>
    </div>
  );
}
