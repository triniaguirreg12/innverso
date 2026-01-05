export const Links = {
  en: {
    terms: 'https://www.skopa.io/english/terms-conditions',
    privacy: 'https://www.skopa.io/english/privacy-policy',
    helpCenter: 'https://skopa.help.center'
  },
  es: {
    terms: 'https://www.skopa.io/spanish/terminos-y-condiciones',
    privacy: 'https://www.skopa.io/spanish/politica-de-privacidad',
    helpCenter: 'https://skopa.help.center'
  }
} as const;

export type LinkLocale = keyof typeof Links;

