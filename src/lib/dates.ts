const DAY = 86_400_000;

const pad = (value: number) => String(value).padStart(2, "0");
const toDate = (day: string) => new Date(`${day}T00:00:00Z`);

export const toDay = (year: number, month: number, date: number) =>
  new Date(Date.UTC(year, month, date)).toISOString().slice(0, 10);

export function today() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export const addDays = (day: string, count: number) =>
  new Date(toDate(day).getTime() + count * DAY).toISOString().slice(0, 10);

export function addMonths(day: string, count: number) {
  const date = toDate(day);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + count;
  const lastDate = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return toDay(year, month, Math.min(date.getUTCDate(), lastDate));
}

export function monthDays(day: string) {
  const first = `${day.slice(0, 7)}-01`;
  const start = addDays(first, -((toDate(first).getUTCDay() + 6) % 7));
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

export const formatDay = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(toDate(day));
