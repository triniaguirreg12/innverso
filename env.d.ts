declare module '@env' {
  export const EXPO_PUBLIC_API_BASE_URL: string;
  export const EXPO_PUBLIC_LOGOS_API_URL: string;
  export const EXPO_PUBLIC_TEST_USER_ID: string;
  export const EXPO_PUBLIC_TEST_CLIENT_ID: string;
  export const EXPO_PUBLIC_TEST_CLIENT_SECRET: string;
  export const EXPO_PUBLIC_PARTNER_ID: string;
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_BASE_URL: string;
      EXPO_PUBLIC_LOGOS_API_URL: string;
      EXPO_PUBLIC_TEST_USER_ID: string;
      EXPO_PUBLIC_TEST_CLIENT_ID: string;
      EXPO_PUBLIC_TEST_CLIENT_SECRET: string;
      EXPO_PUBLIC_PARTNER_ID: string;
    }
  }
}

export {};
