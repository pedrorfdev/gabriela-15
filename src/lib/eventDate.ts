const TIME_ZONE = 'America/Sao_Paulo';

function format(iso: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: TIME_ZONE, ...options }).format(new Date(iso));
}

/** Day, short month and year of an ISO date, in the event's time zone (pt-BR). */
export function getDateParts(iso: string) {
  return {
    day: format(iso, { day: '2-digit' }),
    month: format(iso, { month: 'short' }).replace('.', ''),
    year: format(iso, { year: 'numeric' }),
  };
}

/** "15/02/2027", for messages. */
export function formatNumericDate(iso: string): string {
  return format(iso, { day: '2-digit', month: '2-digit', year: 'numeric' });
}