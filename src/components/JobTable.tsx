import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { JobRecord } from '../types';
import { ZoneSelectModal } from './ZoneSelectModal';

interface JobTableProps {
  domainDescription: string;
  jobs: JobRecord[];
}

export function JobTable({ domainDescription, jobs }: JobTableProps) {
  const navigate = useNavigate();
  const [pendingGrade, setPendingGrade] = useState<string | null>(null);

  function handleGradeClick(grade: string) {
    setPendingGrade(grade);
  }

  function handleZoneSelect(zone: string) {
    if (!pendingGrade) return;
    const systemGrade = `TT${zone}-${pendingGrade}`;
    setPendingGrade(null);
    navigate('/salary-ranges', { state: { zone, systemGrade } });
  }

  if (jobs.length === 0) {
    return (
      <div className="main-content empty">
        <p>No jobs found for this domain.</p>
      </div>
    );
  }

  return (
    <div className="main-content">
      <h2 className="table-title">{domainDescription}</h2>
      <table className="job-table">
        <thead>
          <tr>
            <th>Job Code</th>
            <th>Job Title</th>
            <th>Job Level</th>
            <th>Hourly / Salaried</th>
            <th>Salary Grade</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job['Job Code']}>
              <td>{job['Job Code']}</td>
              <td>{job['Job Title']}</td>
              <td>{job['Job Level']}</td>
              <td>{job['Hourly / Salaried']}</td>
              <td>
                <button
                  className="salary-grade-link"
                  onClick={() => handleGradeClick(job['Salary Grade'])}
                >
                  {job['Salary Grade']}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {pendingGrade && (
        <ZoneSelectModal
          salaryGrade={pendingGrade}
          onSelect={handleZoneSelect}
          onClose={() => setPendingGrade(null)}
        />
      )}
    </div>
  );
}
