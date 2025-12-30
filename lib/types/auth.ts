export interface CreateSoftUserRequestVariables {
  phoneNumber: string;
  countryCode: string;
  partnerId: string;
}

export interface UpdateSoftUserRequestVariables {
  email?: string;
  first_name?: string;
  last_name?: string;
  country_code?: string;
  city?: string;
  region?: string;
  date_of_birth?: string;
  street?: string;
  postal_code?: string;
  apartment?: string;
  tax_id_number?: string;
  documentation_type?: string;
  document?: string;
  document_country_code?: string;
  partner_id?: string;
}

export enum SoftUserKYCStatus {
  APPROVED = 'approved',
  REJECTED = 'rejected',
  RESUBMISSION_REQUESTED = 'resubmission_requested',
  EXPIRED = 'expired',
  ABANDONED = 'abandoned',
  REVIEW = 'review'
}

export interface SoftUserSession {
  id: string;
  status: SoftUserKYCStatus;
  attempt_id: string;
  country: string;
  documentNumber: string;
  expirationDate: string;
  issuingDate: string;
  label: string;
  personIdNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
}

export interface SoftUserResponse {
  id: string;
  phone: string;
  is_employee: boolean;
  country_code?: string;
  first_name?: string;
  last_name?: string;
  city?: string;
  region?: string;
  date_of_birth?: string;
  street?: string;
  postal_code?: string;
  apartment?: string;
  tax_id_number?: string;
  documentation_type?: string;
  document?: string;
  is_full_user: boolean;
  balance: number;
  email?: string;
  is_cfx_kyc_done: boolean;
  session?: SoftUserSession;
}
