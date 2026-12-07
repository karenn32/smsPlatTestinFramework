export type InstalledApp = {
  id_mp: number;
  logo: string;
  status: 'Enable' | 'Disable';
  command: string | null;
  option1: string | null;
  option2: string | null;
  option3: string | null;
  option4: string | null;
  option5: string | null;
  option6: string | null;
  option7: string | null;
  option8: string | null;
  category_name: string | null;
};

export type Application = {
  id_app: number;
  logo: string;
  app: string;
  app_description: string | null;
  url: string | null;
  price: number;
  is_installed: boolean;
};

export type CreateInstalledPayload = {
  id_app: number;
  status: 'Enable' | 'Disable';
};

export type CreateInstalledResponse = {
  id: number | null;
  id_app: number;
  status: 'Enable' | 'Disable';
  command: string | null;
  option1: string | null;
  option2: string | null;
  option3: string | null;
  option4: string | null;
  option5: string | null;
  option6: string | null;
  option7: string | null;
  option8: string | null;
};

export type InstalledListResponse = {
  models: InstalledApp[];
  totalRecords: number;
};

export type ApplicationListResponse = {
  models: Application[];
  totalRecords: number;
};
