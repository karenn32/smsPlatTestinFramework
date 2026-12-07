export type TemplateModel = {
  id_pattern: number;
  name: string;
  pattern: string;
};

export type TemplatesSearchResponse = {
  status: boolean;
  data: { models: TemplateModel[]; totalRecords: number };
};
