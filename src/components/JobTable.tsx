import type { JobRecord } from '../types';

interface JobTableProps {
  domainDescription: string;
  jobs: JobRecord[];
}

export function JobTable({ domainDescription, jobs }: JobTableProps) {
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
                <a
                  href={`#salary-grade-${job['Salary Grade']}`}
                  className="salary-grade-link"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Salary Grade details for: ${job['Salary Grade']}`);
                  }}
                >
                  {job['Salary Grade']}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
