import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SalaryAccordion } from '../components/SalaryAccordion';
import { getRecords, getUnionCompressed, ZONES, type Zone } from '../data/salaryHelpers';
import './SalaryRanges.css';

const ZONE_GRADE_COLS = ['Compa Ratio 85%', 'Compa Ratio 90%', 'Compa Ratio 100%', 'Compa Ratio 110%', 'Maximum'];
const UNION_COLS = ['Compa Ratio 95%', 'Compa Ratio 100%', 'Compa Ratio 110%', 'Maximum'];

const unionRecords = getUnionCompressed();

interface NavState {
  zone?: Zone;
  systemGrade?: string;
}

export function SalaryRanges() {
  const location = useLocation();
  const navState = (location.state ?? {}) as NavState;

  const [zone, setZone] = useState<Zone>(navState.zone ?? '1');
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    TECH: true,
    SALES: false,
    ALL: false,
    UNION: false,
  });

  // When navigated here with a target grade, open the right accordion and scroll
  useEffect(() => {
    if (!navState.systemGrade) return;

    // TECH grades follow TT{zone}-{grade} pattern; open TECH
    setOpenAccordions((prev) => ({ ...prev, TECH: true }));

    const rowId = `grade-row-${navState.systemGrade!.replace(/[^a-zA-Z0-9]/g, '-')}`;

    // Small delay to let the accordion render before scrolling
    const timer = setTimeout(() => {
      const el = document.getElementById(rowId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);

    return () => clearTimeout(timer);
  }, [navState.systemGrade]);

  function toggleAccordion(key: string) {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleZoneChange(z: Zone) {
    setZone(z);
  }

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
                onChange={() => handleZoneChange(z)}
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
          open={openAccordions.TECH}
          onToggle={() => toggleAccordion('TECH')}
          targetGrade={navState.systemGrade}
        />
        <SalaryAccordion
          title="Sales"
          records={getRecords('SALES', zone)}
          columns={ZONE_GRADE_COLS}
          open={openAccordions.SALES}
          onToggle={() => toggleAccordion('SALES')}
        />
        <SalaryAccordion
          title="All"
          records={getRecords('ALL', zone)}
          columns={ZONE_GRADE_COLS}
          open={openAccordions.ALL}
          onToggle={() => toggleAccordion('ALL')}
        />
        <SalaryAccordion
          title="Union Compressed"
          records={unionRecords}
          columns={UNION_COLS}
          open={openAccordions.UNION}
          onToggle={() => toggleAccordion('UNION')}
        />
      </div>
    </div>
  );
}
