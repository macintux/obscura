// Keep calendar days sortable as Date objects while retaining date-only precision.
const calendarDates = new WeakSet<Date>();

export function parseCalendarDate(value: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime()) || formatCalendarDate(date) !== value) {
    return undefined;
  }
  calendarDates.add(date);
  return date;
}

export function isCalendarDate(date: Date): boolean {
  return calendarDates.has(date);
}

export function formatCalendarDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function dateParts(date: Date): [number, number, number] {
  return isCalendarDate(date)
    ? [date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()]
    : [date.getFullYear(), date.getMonth(), date.getDate()];
}
