export interface RequestVerificationRequestVariables {
  skipChecks?: boolean;
  partner_id?: string;
}

export interface RequestVerificationResponse {
  status: string;
  verification: VeriffSessionVerification | undefined;
}

export interface VeriffSessionVerification {
  id: string;
  url: string;
  vendorData: string;
  host: string;
  status: string;
  sessionToken: string;
}

export interface KYCVerifiedInformation {
  status: string;
  user_details?: KYCPersonalDetails;
  document?: KYCDocument;
  reason_code?: string;
}

export interface KYCPersonalDetails {
  first_name?: string;
  last_name?: string;
  city?: string;
  region?: string;
  date_of_birth?: string;
  street?: string;
  postal_code?: string;
  apartment?: string;
  tax_id_number?: string;
  born?: BornDetails;
  send_type?: string;
}

export interface BornDetails {
  city?: string;
  country?: string;
  region?: string;
  street?: string;
  apartment?: string;
}

export interface KYCDocument {
  document_number?: string;
  issuing_date?: string;
  expiration_date?: string;
  label?: string;
  country?: string;
  status?: string;
  person_id_number?: string;
}

export enum KYCStatus {
  APPROVED = 'approved',
  DECLINED = 'declined',
  RESUBMISSION_REQUESTED = 'resubmission_requested',
  SUBMITTED = 'submitted',
  REVIEW = 'review'
}
