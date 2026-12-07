export type CampaignGroup = {
  numbers_count: number;
  name_base: string;
};

export type CampaignActions = {
  canStop: boolean;
  canRestore: boolean;
  canDelete: boolean;
};

export type CampaignModel = {
  id: number;
  delivery_name: string;
  text: string;
  originator: string;
  count_sms: number;
  sent_sms: number;
  sent_parts: number;
  wait_sms: number;
  blocked_sms: number;
  groups: CampaignGroup[];
  excluded_groups: CampaignGroup[];
  phone_count: number;
  phones: string[];
  send_time: string;
  send_from_time: string;
  send_to_time: string;
  send_from_date: string;
  step: string;
  is_halted: string;
  original_step: number;
  created_at: string;
  actions: CampaignActions;
};

export type CampaignsListResponse = {
  models: CampaignModel[];
  totalRecords: number;
};
