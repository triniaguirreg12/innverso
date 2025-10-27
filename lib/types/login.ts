export interface LoginRequestVariables {
  userId: string;
  clientId: string;
  clientSecret: string;
}

export interface LoginResponse {
  type: string;
  access_token: string;
  refresh_token: string;
}
