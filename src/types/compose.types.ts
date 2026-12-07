export type DateDDMMYYYY = `${string}-${string}-${string}`; // dd-mm-yyyy
export type TimeHHMM = `${string}:${string}`; // HH:MM

export type SendSmsPayload = {
  deliveryName: string;

  lifetimeHours: number;
  lifetimeMinutes: number;

  senderId: number;

  dateStart: DateDDMMYYYY;
  timeStart: TimeHHMM;
  timeStop: TimeHHMM;

  phone: string;

  id_aggregating: string | null;
  groups: Record<string, unknown>;
  excludedGroups: Record<string, unknown>;

  withDuplicates: boolean;

  text: string;
};

export type SendSmsSuccessResponse = Record<string, unknown>;

export type ApiErrorResponse = {
  name?: string;
  message?: string;
  code?: number;
  type?: string;
  file?: string;
  line?: number;
  'stack-trace'?: string[];
};
