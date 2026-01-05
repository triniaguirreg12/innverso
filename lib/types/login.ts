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

export interface UserResponse {
  id: string;
  email: string;
  phone: string;
  country_code: string;
  partner_id: string;
  details: {
    first_name: string;
    last_name: string;
    city: string;
    street: string;
    postal_code: string;
    tax_id_number: string;
    region: string;
    avatar?: string;
    date_of_birth?: string;
    apartment?: string;
  };
  created_at: string;
  updated_at: string;
}
