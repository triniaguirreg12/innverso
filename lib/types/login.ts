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

export interface SendOtpRequestVariables {
  phoneNumber: string;
  language: string;
  partnerId: string;
}

export interface SendOtpResponse {
  access_token: string;
  refresh_token: string;
  is_full_user: boolean;
  isEmployee: boolean;
  firstTimeLogged: boolean;
}

export interface VerifyOtpRequestVariables {
  otp: string;
  partnerId: string;
}

export interface VerifyOtpResponse {
  success: boolean;
}

export interface CheckUserAuthenticatedResponse {
  isAuthenticated: boolean;
}
