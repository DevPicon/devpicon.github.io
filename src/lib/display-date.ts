export function displayDate(date: string, locale: string, monthStyle: 'long' | 'short' = 'long'): string {
  const [year, month, day] = date.split('-');
  if (!month) return year;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric', month: monthStyle, ...(day ? { day: 'numeric' as const } : {}), timeZone: 'UTC',
  }).format(new Date(`${year}-${month}-${day || '01'}T12:00:00Z`));
}
