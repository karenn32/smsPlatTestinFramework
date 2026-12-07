// src/types/scheduled.types.ts

export type DeleteAllScheduledResult =
  | { ok: true; status: number; bodyText: string }
  | { ok: false; status: number; bodyText: string };
