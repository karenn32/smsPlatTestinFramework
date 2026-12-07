export type AddBlackListPhonesResult =
  | { ok: true; status: number; bodyText: string }
  | { ok: false; status: number; bodyText: string };

export type DeleteAllBlackListResult =
  | { ok: true; status: number; bodyText: string }
  | { ok: false; status: number; bodyText: string };
