import { formatCalendarDate, parseCalendarDate } from './calendar-date.js';

export function parsePhotoDate(day: string): Date | undefined {
  return day === '1970-01-01' ? undefined : parseCalendarDate(day);
}

export function readPhotoDate(value: unknown): Date | undefined {
  if (value instanceof Date) {
    return Number.isFinite(value.getTime())
      ? parsePhotoDate(formatCalendarDate(value))
      : undefined;
  }
  if (typeof value !== 'string' || value.trim() === '') return undefined;
  const text = value.trim();
  const day = /^\d{4}-\d{2}-\d{2}(?=$|[ T])/.exec(text)?.[0];
  if (day === text) return parsePhotoDate(day);
  const parsed = new Date(text);
  if (!Number.isFinite(parsed.getTime())) return undefined;
  return parsePhotoDate(day ?? formatCalendarDate(parsed));
}
