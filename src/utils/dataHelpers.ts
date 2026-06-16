import rawData from '../data/jfa.json';
import type { JobRecord, SubFunction } from '../types';

export const allRecords: JobRecord[] = rawData as JobRecord[];

export function buildNavTree(): SubFunction[] {
  const subFunctionMap = new Map<string, { description: string; domains: Map<string, string> }>();

  for (const record of allRecords) {
    const sfCode = record['Job Sub-Family Code'];
    const sfDesc = record['Job Sub-Family Description'];
    const domainCode = record['KP Domain'];
    const domainDesc = record['KP Domain Description'];

    if (!sfCode || !sfDesc) continue;

    if (!subFunctionMap.has(sfCode)) {
      subFunctionMap.set(sfCode, { description: sfDesc, domains: new Map() });
    }

    const sf = subFunctionMap.get(sfCode)!;
    if (domainCode && domainDesc) {
      sf.domains.set(domainCode, domainDesc);
    }
  }

  return Array.from(subFunctionMap.entries())
    .map(([code, { description, domains }]) => ({
      code,
      description,
      domains: Array.from(domains.entries())
        .map(([domainCode, domainDesc]) => ({ code: domainCode, description: domainDesc }))
        .sort((a, b) => a.description.localeCompare(b.description)),
    }))
    .sort((a, b) => a.description.localeCompare(b.description));
}

export function getJobsByDomain(domainCode: string): JobRecord[] {
  return allRecords
    .filter((r) => r['KP Domain'] === domainCode)
    .sort((a, b) => Number(a['Job Level Code']) - Number(b['Job Level Code']));
}
