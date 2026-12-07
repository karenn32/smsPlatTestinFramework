import type { APIRequestContext } from '@playwright/test';
import { expect } from '@playwright/test';
import type {
  EmailTemplateModel,
  EmailTemplateVariable,
  SeededEmailTemplate,
} from '../types/email-template.types';
import { getApiBaseUrl } from './client';

const EMAIL_TEMPLATE_BASE = '/cabinet/v1/token/email/template';
const EMAIL_TEMPLATE_MUTATION_BASE = '/cabinet/v1/email/template';
const UNSUBSCRIBE_URL = 'https://unsubscribe.example';

type EmailTemplateListResponse = {
  models?: EmailTemplateModel[];
  totalRecords?: number;
  data?: {
    models?: EmailTemplateModel[];
    totalRecords?: number;
  };
};

type CreateEmailTemplateData = {
  name: string;
  title: string;
  compiled_html: string;
  template_json: EmailTemplateModel['template_json'];
  template_variables: EmailTemplateVariable[];
};

function replaceFirstHref(value: unknown): boolean {
  if (Array.isArray(value)) {
    return value.some(replaceFirstHref);
  }
  if (!value || typeof value !== 'object') {
    return false;
  }

  const record = value as Record<string, unknown>;
  if (typeof record.href === 'string') {
    record.href = UNSUBSCRIBE_URL;
    return true;
  }
  return Object.values(record).some(replaceFirstHref);
}

function setDefaultButtonUrl(value: unknown): boolean {
  if (Array.isArray(value)) {
    return value.some(setDefaultButtonUrl);
  }
  if (!value || typeof value !== 'object') {
    return false;
  }

  const record = value as Record<string, unknown>;
  if (record.type === 'button') {
    return replaceFirstHref(record);
  }
  return Object.values(record).some(setDefaultButtonUrl);
}

function prepareSeedTemplateJson(templateJson: EmailTemplateModel['template_json']): string {
  const design =
    typeof templateJson === 'string' ? (JSON.parse(templateJson) as unknown) : templateJson;
  if (!setDefaultButtonUrl(design)) {
    throw new Error('The seed email template button URL could not be configured');
  }
  return JSON.stringify(design);
}

export async function getEmailTemplates(
  req: APIRequestContext,
  token: string,
  options: { name?: string; title?: string; page?: number; rows?: number } = {}
): Promise<{ models: EmailTemplateModel[]; totalRecords: number }> {
  const params = new URLSearchParams();
  const { name, title, page = 0, rows = 100 } = options;

  params.set('pagination[page]', String(page));
  params.set('pagination[rows]', String(rows));
  params.set('filters[primitiveFilters][name][matchMode]', 'startsWith');
  params.set('filters[primitiveFilters][title][matchMode]', 'startsWith');
  if (name) params.set('filters[primitiveFilters][name][value]', name);
  if (title) params.set('filters[primitiveFilters][title][value]', title);

  const response = await req.get(`${getApiBaseUrl()}${EMAIL_TEMPLATE_BASE}?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });
  const bodyText = await response.text();
  expect(response.ok(), `getEmailTemplates failed: ${response.status()} ${bodyText}`).toBeTruthy();

  const body = JSON.parse(bodyText) as EmailTemplateListResponse;
  const data = body.data ?? body;
  return {
    models: data.models ?? [],
    totalRecords: data.totalRecords ?? 0,
  };
}

export async function createEmailTemplate(
  req: APIRequestContext,
  token: string,
  data: CreateEmailTemplateData
): Promise<SeededEmailTemplate> {
  const response = await req.post(`${getApiBaseUrl()}${EMAIL_TEMPLATE_MUTATION_BASE}`, {
    headers: { Authorization: `Bearer ${token}` },
    data,
    timeout: 15_000,
  });
  const bodyText = await response.text();
  expect(
    response.ok(),
    `createEmailTemplate failed: ${response.status()} ${bodyText}`
  ).toBeTruthy();

  const body = bodyText
    ? (JSON.parse(bodyText) as {
        id?: number;
        data?: { id?: number; model?: { id?: number } };
      })
    : {};
  const responseId = body.id ?? body.data?.id ?? body.data?.model?.id;
  if (responseId !== undefined) {
    return { id: responseId, name: data.name, title: data.title };
  }

  const created = (await getEmailTemplates(req, token, { name: data.name })).models.find(
    (model) => model.name === data.name
  );
  if (!created) {
    throw new Error(`Created email template was not found: ${data.name}`);
  }
  return { id: created.id, name: created.name, title: created.title };
}

export async function seedEmailTemplates(
  req: APIRequestContext,
  token: string,
  count: number,
  prefix = 'AUTO-Email-Template'
): Promise<SeededEmailTemplate[]> {
  const source = (await getEmailTemplates(req, token)).models.find((model) =>
    JSON.stringify(model.template_json).includes('VERIFY YOUR EMAIL')
  );
  if (!source) {
    throw new Error('An existing email template with the default button is required for seeding');
  }

  const compiledHtml = source.compiled_html.includes(UNSUBSCRIBE_URL)
    ? source.compiled_html
    : `${source.compiled_html}<a href="${UNSUBSCRIBE_URL}">Unsubscribe</a>`;
  const templateJson = prepareSeedTemplateJson(source.template_json);
  const timestamp = Date.now();
  const created: SeededEmailTemplate[] = [];

  for (let index = 1; index <= count; index += 1) {
    const suffix = `${timestamp}-${index}-${Math.random().toString(36).slice(2, 8)}`;
    created.push(
      await createEmailTemplate(req, token, {
        name: `${prefix}-${suffix}`,
        title: `${prefix} Title ${String(index).padStart(2, '0')} ${suffix}`,
        compiled_html: compiledHtml,
        template_json: templateJson,
        template_variables: [],
      })
    );
  }

  return created;
}

export async function deleteEmailTemplatesById(
  req: APIRequestContext,
  token: string,
  ids: number[]
) {
  for (const id of ids) {
    const response = await req.delete(`${getApiBaseUrl()}${EMAIL_TEMPLATE_MUTATION_BASE}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15_000,
    });
    if (response.status() === 404) continue;
    const bodyText = await response.text();
    expect(
      response.ok(),
      `deleteEmailTemplate failed: ${response.status()} ${bodyText}`
    ).toBeTruthy();
  }
}

export async function deleteEmailTemplatesByName(
  req: APIRequestContext,
  token: string,
  names: string[]
) {
  const uniqueNames = [...new Set(names)];
  const ids: number[] = [];

  for (const name of uniqueNames) {
    const models = (await getEmailTemplates(req, token, { name })).models;
    ids.push(...models.filter((model) => model.name === name).map((model) => model.id));
  }

  await deleteEmailTemplatesById(req, token, ids);
}

export { UNSUBSCRIBE_URL };
