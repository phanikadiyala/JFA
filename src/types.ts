export interface JobRecord {
  'Job Family Code': string;
  'Job Family': string;
  'Job Sub-Family Code': string;
  'Job Sub-Family Description': string;
  'Domain Sort Column': string;
  'KP Domain': string;
  'KP Domain Description': string;
  'Job Code': string;
  'Job Title': string;
  'Job Level Code': string;
  'Job Level': string;
  'Hourly / Salaried': string;
  'Salary Grade': string;
}

export interface SubFunction {
  code: string;
  description: string;
  domains: Domain[];
}

export interface Domain {
  code: string;
  description: string;
}
