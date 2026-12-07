export type SubAccountData = {
  id_user: number;
  login: string;
  name: string;
  phone: number;
  e_mail: string;
  company_name: string | null;
  date_registration: string | null;
};

export type CreateSubAccountPayload = {
  login: string;
  pass: string;
  name: string;
  phone: string;
  e_mail: string;
  company_name?: string;
};

export type CreateSubAccountResponse = {
  message: string;
  data: SubAccountData;
};
