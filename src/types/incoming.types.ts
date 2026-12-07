// src/types/incoming.types.ts

export interface IncomingRecord {
  id: number;
  direction: string;
  sender: string;
  phone: string;
  date_receive: string;
  text_sms: string;
  campaign: string | null;
}

export interface IncomingListResponse {
  models: IncomingRecord[];
  totalRecords: number;
}

export interface AddToAddressBookPayload {
  id_base: number | null;
  name_base: string | null;
  ids: number[];
}

export interface AddToAddressBookResponse {
  success: boolean;
  message?: string;
}

export interface DeleteSelectedIncomingPayload {
  ids: number[];
}

export interface DeleteSelectedIncomingResponse {
  success: boolean;
}
