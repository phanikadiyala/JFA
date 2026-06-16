import { useState } from 'react';
import type { SubFunction } from '../types';

interface LeftNavProps {
  navTree: SubFunction[];
  selectedDomain: string | null;
  onSelectDomain: (domainCode: string, domainDesc: string) => void;
}

export function LeftNav({ navTree, selectedDomain, onSelectDomain }: LeftNavProps) {
  const [expandedSubFunctions, setExpandedSubFunctions] = useState<Set<string>>(new Set());

  function toggleSubFunction(code: string) {
    setExpandedSubFunctions((prev) => {
      if (prev.has(code)) return new Set();
      return new Set([code]);
    });
  }

  return (
    <nav className="left-nav">
      <div className="nav-header">Job Functions</div>
      <ul className="nav-list">
        {navTree.map((sf) => (
          <li key={sf.code} className="nav-subfunction">
            <button
              className="subfunction-toggle"
              onClick={() => toggleSubFunction(sf.code)}
              aria-expanded={expandedSubFunctions.has(sf.code)}
            >
              <span className="toggle-icon">
                {expandedSubFunctions.has(sf.code) ? '▾' : '▸'}
              </span>
              <span className="subfunction-name">{sf.description}</span>
            </button>
            {expandedSubFunctions.has(sf.code) && (
              <ul className="domain-list">
                {sf.domains.map((domain) => (
                  <li key={domain.code}>
                    <button
                      className={`domain-item${selectedDomain === domain.code ? ' active' : ''}`}
                      onClick={() => onSelectDomain(domain.code, domain.description)}
                    >
                      {domain.description}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
