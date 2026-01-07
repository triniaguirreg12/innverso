export const Links = {
  en: {
    terms: 'https://innverso.io/terms',
    privacy: 'https://innverso.io/privacy',
    helpCenter: 'https://innverso.io/help'
  },
  es: {
    terms: 'https://innverso.io/terms',
    privacy: 'https://innverso.io/privacy',
    helpCenter: 'https://innverso.io/help'
  }
} as const;

export type LinkLocale = keyof typeof Links;

