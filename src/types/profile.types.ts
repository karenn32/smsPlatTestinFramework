export interface ProfileData {
  small_balance: number;
  name: string;
  laravel_2fa: boolean;
  phone: number;
  e_mail: string;
  e_mail_pu: string;
  e_mail_billing: string;
  local_time: number;
  time_zone: string; // IANA timezone name, e.g. "Europe/Berlin"
  company_name: string;
}

/**
 * Response from GET /cabinet/v1/token/profile
 */
export interface GetProfileResponse {
  profile: ProfileData;
  timezone: string; // IANA timezone name, e.g. "Europe/Berlin", "America/Atikokan"
  timezones: Record<string, string>;
}

/**
 * Payload for PATCH /cabinet/v1/token/profile
 */
export interface UpdateProfilePayload {
  company_name: string;
  e_mail: string;
  e_mail_billing: string;
  e_mail_pu: string;
  name: string;
  phone: number;
  small_balance: number;
  timezone: string; // IANA timezone name, e.g. "Europe/Berlin"
}

export interface UpdateProfileResponse {
  profile?: ProfileData;
  timezone?: string;
  timezones?: Record<string, string>;
}
