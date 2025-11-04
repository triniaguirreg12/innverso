declare module '@env' {
  export const EXPO_PUBLIC_API_BASE_URL: string;
  export const EXPO_PUBLIC_LOGOS_API_URL: string;
  export const EXPO_PUBLIC_PARTNER_ID: string;
  export const EXPO_PUBLIC_GOOGLE_MAPS_API_KEY: string;
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_BASE_URL: string;
      EXPO_PUBLIC_LOGOS_API_URL: string;
      EXPO_PUBLIC_PARTNER_ID: string;
      EXPO_PUBLIC_GOOGLE_MAPS_API_KEY: string;
    }
  }
}

export {};
