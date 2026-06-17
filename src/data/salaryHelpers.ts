import rawData from './salary-ranges.json';

export interface SalaryRecord {
  GEO: string;
  GRADE: string;
  'SYSTEM GRADE': string;
  'Compa Ratio 85%'?: string;
  'Compa Ratio 90%'?: string;
  'Compa Ratio 95%'?: string;
  'Compa Ratio 100%': string;
  'Compa Ratio 110%': string;
  Maximum: string;
}

export type GradeType = 'TECH' | 'SALES' | 'ALL' | 'UNION COMPRESSED';

export const allSalaryRecords: SalaryRecord[] = rawData as SalaryRecord[];

export const ZONES = ['1', '2', '3', '4', '5'] as const;
export type Zone = (typeof ZONES)[number];

export function getRecords(grade: GradeType, geo: string): SalaryRecord[] {
  return allSalaryRecords.filter((r) => r.GRADE === grade && r.GEO === geo);
}

export function getUnionCompressed(): SalaryRecord[] {
  return allSalaryRecords.filter((r) => r.GRADE === 'UNION COMPRESSED');
}
