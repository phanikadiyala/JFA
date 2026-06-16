import { useState, useMemo } from 'react';
import { LeftNav } from './components/LeftNav';
import { JobTable } from './components/JobTable';
import { buildNavTree, getJobsByDomain } from './utils/dataHelpers';
import type { JobRecord } from './types';
import './App.css';

function App() {
  const navTree = useMemo(() => buildNavTree(), []);
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [selectedDomainDesc, setSelectedDomainDesc] = useState<string>('');
  const [jobs, setJobs] = useState<JobRecord[]>([]);

  function handleSelectDomain(domainCode: string, domainDesc: string) {
    setSelectedDomain(domainCode);
    setSelectedDomainDesc(domainDesc);
    setJobs(getJobsByDomain(domainCode));
  }

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>Job Function Architecture</h1>
      </header>
      <div className="app-body">
        <LeftNav
          navTree={navTree}
          selectedDomain={selectedDomain}
          onSelectDomain={handleSelectDomain}
        />
        <main className="main-area">
          {selectedDomain ? (
            <JobTable domainDescription={selectedDomainDesc} jobs={jobs} />
          ) : (
            <div className="placeholder">
              <p>Select a domain from the left panel to view job details.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
