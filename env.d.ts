declare module '@env' {
  export const EXPO_PUBLIC_API_BASE_URL: string;
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_BASE_URL: string;
    }
  }
}

export {};
