import { ICountry } from 'react-native-country-select';

/**
 * Mapping of country codes to their basic display information
 * This is used when we need to pre-fill country data from a session
 * where we only have the country code available
 */
export const COUNTRY_DATA_MAP: Record<string, Partial<ICountry>> = {
  US: {
    cca2: 'US' as any,
    name: {
      common: 'United States',
      official: 'United States of America',
      native: {}
    },
    flag: '🇺🇸',
    translations: {
      spa: {
        official: 'Estados Unidos de América',
        common: 'Estados Unidos'
      }
    }
  },
  MX: {
    cca2: 'MX' as any,
    name: {
      common: 'Mexico',
      official: 'United Mexican States',
      native: {}
    },
    flag: '🇲🇽',
    translations: {
      spa: {
        official: 'Estados Unidos Mexicanos',
        common: 'México'
      }
    }
  },
  CO: {
    cca2: 'CO' as any,
    name: {
      common: 'Colombia',
      official: 'Republic of Colombia',
      native: {}
    },
    flag: '🇨🇴',
    translations: {
      spa: {
        official: 'República de Colombia',
        common: 'Colombia'
      }
    }
  },
  AR: {
    cca2: 'AR' as any,
    name: {
      common: 'Argentina',
      official: 'Argentine Republic',
      native: {}
    },
    flag: '🇦🇷',
    translations: {
      spa: {
        official: 'República Argentina',
        common: 'Argentina'
      }
    }
  },
  CL: {
    cca2: 'CL' as any,
    name: {
      common: 'Chile',
      official: 'Republic of Chile',
      native: {}
    },
    flag: '🇨🇱',
    translations: {
      spa: {
        official: 'República de Chile',
        common: 'Chile'
      }
    }
  },
  PE: {
    cca2: 'PE' as any,
    name: {
      common: 'Peru',
      official: 'Republic of Peru',
      native: {}
    },
    flag: '🇵🇪',
    translations: {
      spa: {
        official: 'República del Perú',
        common: 'Perú'
      }
    }
  },
  BR: {
    cca2: 'BR' as any,
    name: {
      common: 'Brazil',
      official: 'Federative Republic of Brazil',
      native: {}
    },
    flag: '🇧🇷',
    translations: {
      spa: {
        official: 'República Federativa del Brasil',
        common: 'Brasil'
      }
    }
  },
  CA: {
    cca2: 'CA' as any,
    name: {
      common: 'Canada',
      official: 'Canada',
      native: {}
    },
    flag: '🇨🇦',
    translations: {
      spa: {
        official: 'Canadá',
        common: 'Canadá'
      }
    }
  },
  VE: {
    cca2: 'VE' as any,
    name: {
      common: 'Venezuela',
      official: 'Bolivarian Republic of Venezuela',
      native: {}
    },
    flag: '🇻🇪',
    translations: {
      spa: {
        official: 'República Bolivariana de Venezuela',
        common: 'Venezuela'
      }
    }
  },
  BO: {
    cca2: 'BO' as any,
    name: {
      common: 'Bolivia',
      official: 'Plurinational State of Bolivia',
      native: {}
    },
    flag: '🇧🇴',
    translations: {
      spa: {
        official: 'Estado Plurinacional de Bolivia',
        common: 'Bolivia'
      }
    }
  },
  EC: {
    cca2: 'EC' as any,
    name: {
      common: 'Ecuador',
      official: 'Republic of Ecuador',
      native: {}
    },
    flag: '🇪🇨',
    translations: {
      spa: {
        official: 'República del Ecuador',
        common: 'Ecuador'
      }
    }
  }
};

/**
 * Get country data by country code
 * Returns a partial ICountry object that can be used for display purposes
 */
export function getCountryDataByCode(countryCode: string): ICountry | null {
  const countryData = COUNTRY_DATA_MAP[countryCode];
  return countryData ? (countryData as ICountry) : null;
}

