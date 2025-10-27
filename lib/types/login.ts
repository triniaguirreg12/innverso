export interface LoginRequestVariables {
  userId: string;
  clientId: string;
  clientSecret: string;
}

export interface LoginResponse {
  type: string;
  accessToken: string;
  refreshToken: string;
}
