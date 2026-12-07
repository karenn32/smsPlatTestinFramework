// src/types/blocked.types.ts

export interface BlockedRecord {
  id: number;
  direction: {
    country: string;
    mcc: string;
    mnc?: string;
  };
  phone: string;
  sender: string;
  text_sms: string;
  date_receive: string;
  error: string;
  error_description: string;
  sms_type?: string;
}

export interface BlockedListResponse {
  models: BlockedRecord[];
  totalRecords: number;
}

export interface BlockedFilters {
  id?: string;
  mcc?: string[];
  phone?: string;
  originator?: string;
  text_sms?: string;
  time_receiving?: string;
  error?: string;
  error_description?: string;
}
