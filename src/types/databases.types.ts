export type TimeHHMMSS = `${string}:${string}:${string}`;
export type LanguageCode = 'en' | 'ru' | 'ua' | string;

export type CreateDatabasePayload = {
  name_base: string;
  time_birth: TimeHHMMSS;
  local_time_birth: boolean;
  on_birth: boolean;
  originator_birth: string;
  text_birth: string;
  language_birth: LanguageCode;
};

export type CreateDatabaseSuccessResponse = {
  message: 'Successfully';
  id_base: number;
};
