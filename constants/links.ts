export const Links = {
  en: {
    terms: 'https://innverso.io/terms',
    privacy: 'https://innverso.io/privacy',
    helpCenter: 'https://skopa.help.center'
  },
  es: {
    terms: 'https://innverso.io/terms',
    privacy: 'https://innverso.io/privacy',
    helpCenter: 'https://skopa.help.center'
  }
} as const;

export type LinkLocale = keyof typeof Links;

