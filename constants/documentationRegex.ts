/**
 * Documentation regex patterns by country
 * Based on country-specific document and tax ID requirements
 */

interface DocumentationConfig {
  idType: string;
  idRegex: string;
  tributaryId: string;
  tributaryRegex: string;
}

export const DOCUMENTATION_BY_COUNTRY: Record<string, DocumentationConfig> = {
  AR: {
    idType: 'DNI',
    idRegex: '^\\d{7,8}$',
    tributaryId: 'CUIT',
    tributaryRegex: '^\\d{11}$'
  },
  BR: {
    idType: 'CPF',
    idRegex: '^\\d{11}$',
    tributaryId: 'CNPJ',
    tributaryRegex: '^\\d{14}$'
  },
  CA: {
    idType: 'ID',
    idRegex: '^[A-Za-z]{0,2}\\d{6,14}$',
    tributaryId: 'BN',
    tributaryRegex: '^\\d{9}$'
  },
  CL: {
    idType: 'RUN',
    idRegex: '^\\d{7,8}[0-9kK]$',
    tributaryId: 'RUT',
    tributaryRegex: '^\\d{7,8}[0-9kK]$'
  },
  CO: {
    idType: 'CED_CIU',
    idRegex: '^\\d{6,10}$',
    tributaryId: 'NIT',
    tributaryRegex: '^\\d{9,10}$'
  },
  MX: {
    idType: 'CURP',
    idRegex: '^[A-Za-z]{4}\\d{6}[A-Za-z]{6}(\\d{2}|[A-Za-z]\\d)$',
    tributaryId: 'RFC',
    tributaryRegex: '^[A-Za-z]{4}\\d{6}[A-Za-z]{6}(\\d{2}|[A-Za-z]\\d)$'
  },
  PE: {
    idType: 'DNI',
    idRegex: '^\\d{8}$',
    tributaryId: 'RUC',
    tributaryRegex: '^\\d{11}$'
  },
  US: {
    idType: 'ID',
    idRegex: '^\\d{9}$',
    tributaryId: 'SSN',
    tributaryRegex: '^\\d{9}$'
  },
  VE: {
    idType: 'ID',
    idRegex: '^[VvEe]?\\d{7,12}$',
    tributaryId: 'RUC',
    tributaryRegex: '^\\d{11}$'
  },
  BO: {
    idType: 'ID',
    idRegex: '^\\d{9}$',
    tributaryId: 'NIT',
    tributaryRegex: '^\\d{9,10}$'
  },
  EC: {
    idType: 'CÉDULA',
    idRegex: '^\\d{10}$',
    tributaryId: 'RUC',
    tributaryRegex: '^\\d{13}$'
  }
};

export const GENERIC_TAX_ID_REGEX = '^[A-Za-z0-9]{2,30}$';

/**
 * Get the tributary information for a specific country
 */
export function getTributaryInformation(countryCode: string): {
  tributaryId: string;
  tributaryRegex: string;
} {
  const config = DOCUMENTATION_BY_COUNTRY[countryCode];

  return {
    tributaryId: config?.tributaryId || '',
    tributaryRegex: config?.tributaryRegex || GENERIC_TAX_ID_REGEX
  };
}

/**
 * Get the ID information for a specific country
 */
export function getIdInformation(countryCode: string): {
  idType: string;
  idRegex: string;
} {
  const config = DOCUMENTATION_BY_COUNTRY[countryCode];

  return {
    idType: config?.idType || 'ID',
    idRegex: config?.idRegex || ''
  };
}
