export const HEADERS = {
  AUTHORIZATION: 'Authorization',
  CONTENT_TYPE: 'Content-Type'
};

export const QUERY_STATUS = {
  ERROR: 'error',
  LOADING: 'loading',
  SUCCESS: 'success'
};

export const STATUS_CODES = {
  UNAUTHORIZED: 401
};

export const AUTH_ENDPOINTS = [
  '/auth/otp', 
  '/auth/otp/validate', 
  '/users/current',
  '/payment_gateway/balance'
];

export const RESEND_OTP_TIMEOUT_SECONDS = 60;
