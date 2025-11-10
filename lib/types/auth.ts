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
  partner_id?: string;
}

export enum SoftUserStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended'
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
  session?: SoftUserStatus;
  is_cfx_kyc_done: boolean;
}
