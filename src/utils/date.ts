export function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function formatDateDDMMYYYY(date: Date): `${string}-${string}-${string}` {
  const dd = pad2(date.getDate());
  const mm = pad2(date.getMonth() + 1);
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export function formatYYYYMMDD(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function ddmmyyyyToYyyyMmDd(v: string): string {
  const [dd, mm, yyyy] = v.split('-');
  return `${yyyy}-${mm}-${dd}`;
}
