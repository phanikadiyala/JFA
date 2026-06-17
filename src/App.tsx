import { useState, useMemo } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { LeftNav } from './components/LeftNav';
import { JobTable } from './components/JobTable';
import { SalaryRanges } from './pages/SalaryRanges';
import { buildNavTree, getJobsByDomain } from './utils/dataHelpers';
import type { JobRecord } from './types';
import './App.css';

function JfaPage() {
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
    <div className="page-body">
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
  );
}

function App() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>Job Function Architecture</h1>
        <nav className="top-nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'top-nav-link active' : 'top-nav-link'}>
            Job Functions
          </NavLink>
          <NavLink to="/salary-ranges" className={({ isActive }) => isActive ? 'top-nav-link active' : 'top-nav-link'}>
            Salary Ranges
          </NavLink>
        </nav>
      </header>
      <div className="app-body">
        <Routes>
          <Route path="/" element={<JfaPage />} />
          <Route
            path="/salary-ranges"
            element={
              <main className="main-area">
                <SalaryRanges />
              </main>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
