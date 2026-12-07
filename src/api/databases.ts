import type { APIRequestContext } from '@playwright/test';
import type {
  CreateDatabasePayload,
  CreateDatabaseSuccessResponse,
} from '../types/databases.types';
import { getApiBaseUrl } from './client';

const CREATE_DB_PATH = '/cabinet/v1/token/base';
const DELETE_ALL_PATH = '/cabinet/v1/token/base/all';
const GET_ALL_PATH = '/cabinet/v1/token/base/all';
const ADD_ONE_NUMBER_PATH = '/cabinet/v1/token/base';
const GET_NUMBERS_PATH = '/cabinet/v1/token/base';

export type GetAllBasesParams = {
  page?: number;
  rows?: number;
  phone?: string | null;
};

export type BaseModel = {
  id_base: number;
  name_base?: string;
  name?: string;
  numbers_count?: number;
};

export type GetAllBasesResponse = {
  models?: BaseModel[];
  totalRecords?: number;
};

export type AddOneNumberPayload = {
  phone: string;
  name: string;
  surname: string;
  patronymic: string;
  date_birth: string;
  email: string;
  male: string;
  addition_1: string;
  addition_2: string;
  addition_3: string;
  addition_4: string;
  addition_5: string;
  addition_6: string;
  addition_7: string;
  addition_8: string;
  addition_9: string;
  addition_10: string;
};

export type GetNumbersResponse = {
  models: Array<{ id_base: number; phone: number | string }>;
  totalRecords: number;
};

export async function createDatabase(
  req: APIRequestContext,
  token: string,
  payload: CreateDatabasePayload
): Promise<CreateDatabaseSuccessResponse> {
  if (!token) throw new Error('Bearer token required');

  const res = await req.post(`${getApiBaseUrl()}${CREATE_DB_PATH}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    data: payload,
    timeout: 15_000,
  });

  const text = await res.text();

  if (res.status() !== 200) {
    throw new Error(`createDatabase failed: ${res.status()} ${text}`);
  }

  return JSON.parse(text) as CreateDatabaseSuccessResponse;
}

export async function deleteAllDatabases(req: APIRequestContext, token: string): Promise<void> {
  if (!token) throw new Error('Bearer token required');

  const res = await req.delete(`${getApiBaseUrl()}${DELETE_ALL_PATH}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    timeout: 15_000,
  });

  if (res.ok()) return;

  // When there are no bases, backend may return 400 with a generic error.
  if (res.status() === 400) {
    return;
  }

  throw new Error(`deleteAllDatabases failed: ${res.status()} ${await res.text()}`);
}

export async function getAllBases(
  req: APIRequestContext,
  token: string,
  params: GetAllBasesParams = {}
): Promise<GetAllBasesResponse> {
  if (!token) throw new Error('Bearer token required');

  const { page = 0, rows = 200, phone = null } = params;
  const searchParams = new URLSearchParams();
  searchParams.set('pagination[page]', String(page));
  searchParams.set('pagination[rows]', String(rows));
  searchParams.set('filters[phone][matchMode]', 'contains');
  searchParams.set('filters[primitiveFilters][phone][custom]', 'true');
  if (phone) {
    searchParams.set('filters[phone][value]', phone);
    searchParams.set('filters[primitiveFilters][phone][value]', phone);
  }

  const res = await req.get(`${getApiBaseUrl()}${GET_ALL_PATH}?${searchParams.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15_000,
  });

  if (!res.ok()) {
    throw new Error(`getAllBases failed: ${res.status()} ${await res.text()}`);
  }

  return (await res.json()) as GetAllBasesResponse;
}

export async function getDbIdByName(
  req: APIRequestContext,
  token: string,
  nameBase: string
): Promise<number> {
  const json = await getAllBases(req, token);
  const models = json.models ?? [];

  const found = models.find((m) => {
    const name = String(m.name_base ?? m.name ?? '');
    return name.includes(nameBase);
  });

  if (!found) throw new Error(`DB not found in get-all by nameBase: ${nameBase}`);

  // backend may return different id field names (id, id_base, id_database)
  const rawId =
    (found as any).id ??
    (found as any).id_base ??
    (found as any).id_database ??
    (found as any).idBase;
  const numericId = Number(rawId);
  if (!Number.isFinite(numericId)) {
    throw new Error(`DB id is not a number for nameBase=${nameBase}, rawId=${String(rawId)}`);
  }
  return numericId;
}

export type AddOneNumberResponse = {
  id_phone: number;
  id_base: number;
  phone: number | string;
  name: string;
  surname: string;
  patronymic: string;
  date_birth: string | null;
  male: string | null;
  email: string | null;
  addition_1: string;
  addition_2: string;
  addition_3: string;
  addition_4: string;
  addition_5: string;
  addition_6: string;
  addition_7: string;
  addition_8: string;
  addition_9: string;
  addition_10: string;
};

export async function addOneNumberToDb(
  req: APIRequestContext,
  token: string,
  params: {
    id: number;
    phone: string;
    name?: string;
    surname?: string;
    patronymic?: string;
    date_birth?: string;
    email?: string;
    male?: string;
    addition_1?: string;
    addition_2?: string;
    addition_3?: string;
    addition_4?: string;
    addition_5?: string;
    addition_6?: string;
    addition_7?: string;
    addition_8?: string;
    addition_9?: string;
    addition_10?: string;
  }
): Promise<AddOneNumberResponse> {
  if (!token) throw new Error('Bearer token required');

  const payload: AddOneNumberPayload = {
    phone: params.phone,
    name: params.name ?? '',
    surname: params.surname ?? '',
    patronymic: params.patronymic ?? '',
    date_birth: params.date_birth ?? '',
    email: params.email ?? '',
    male: params.male ?? '',
    addition_1: params.addition_1 ?? '',
    addition_2: params.addition_2 ?? '',
    addition_3: params.addition_3 ?? '',
    addition_4: params.addition_4 ?? '',
    addition_5: params.addition_5 ?? '',
    addition_6: params.addition_6 ?? '',
    addition_7: params.addition_7 ?? '',
    addition_8: params.addition_8 ?? '',
    addition_9: params.addition_9 ?? '',
    addition_10: params.addition_10 ?? '',
  };

  const url = `${getApiBaseUrl()}${ADD_ONE_NUMBER_PATH}/${params.id}/number?channel=sms`;
  const res = await req.post(url, {
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    data: payload,
    timeout: 15_000,
  });

  const text = await res.text();
  if (!res.ok()) {
    throw new Error(`addOneNumberToDb failed: ${res.status()} ${res.statusText()} | body: ${text}`);
  }

  try {
    return JSON.parse(text) as AddOneNumberResponse;
  } catch {
    throw new Error(`addOneNumberToDb: invalid JSON response: ${text}`);
  }
}

export async function getNumbers(
  req: APIRequestContext,
  token: string,
  id: number
): Promise<GetNumbersResponse> {
  if (!token) throw new Error('Bearer token required');

  const searchParams = new URLSearchParams();
  searchParams.set('pagination[page]', '0');
  searchParams.set('pagination[rows]', '20');
  searchParams.set('filters[id_phone][operator]', 'and');
  searchParams.set('filters[id_phone][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[phone][operator]', 'or');
  searchParams.set('filters[phone][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[name][operator]', 'or');
  searchParams.set('filters[name][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[surname][operator]', 'or');
  searchParams.set('filters[surname][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[patronymic][operator]', 'and');
  searchParams.set('filters[patronymic][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[date_birth][operator]', 'or');
  searchParams.set('filters[date_birth][constraints][0][matchMode]', 'dateIs');
  searchParams.set('filters[male][operator]', 'and');
  searchParams.set('filters[male][constraints][0][matchMode]', 'equals');
  searchParams.set('filters[addition_1][operator]', 'and');
  searchParams.set('filters[addition_1][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_2][operator]', 'and');
  searchParams.set('filters[addition_2][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_3][operator]', 'and');
  searchParams.set('filters[addition_3][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_4][operator]', 'and');
  searchParams.set('filters[addition_4][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_5][operator]', 'and');
  searchParams.set('filters[addition_5][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_6][operator]', 'and');
  searchParams.set('filters[addition_6][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_7][operator]', 'and');
  searchParams.set('filters[addition_7][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_8][operator]', 'and');
  searchParams.set('filters[addition_8][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_9][operator]', 'and');
  searchParams.set('filters[addition_9][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[addition_10][operator]', 'and');
  searchParams.set('filters[addition_10][constraints][0][matchMode]', 'contains');
  searchParams.set('filters[primitiveFilters][phone][matchMode]', 'contains');

  const res = await req.get(
    `${getApiBaseUrl()}${GET_NUMBERS_PATH}/${id}/numbers?${searchParams.toString()}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15_000,
    }
  );

  if (!res.ok()) {
    throw new Error(`getNumbers failed: ${res.status()} ${await res.text()}`);
  }

  return (await res.json()) as GetNumbersResponse;
}
