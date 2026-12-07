export type EmailTemplateVariable = {
  name: string;
  field: string;
  default_value: string;
};

export type EmailTemplateModel = {
  id: number;
  name: string;
  title: string;
  compiled_html: string;
  template_json: string | Record<string, unknown> | null;
  template_variables: EmailTemplateVariable[] | string;
};

export type SeededEmailTemplate = {
  id: number;
  name: string;
  title: string;
};
