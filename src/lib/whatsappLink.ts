import { eventConfig } from '@/data/event';
import { rsvpContact } from '@/data/rsvp';
import { formatNumericDate } from '@/lib/eventDate';

export interface SummaryPerson {
  name: string;
  note: string;
}

const NONE = '—';

/** The ready-made message the guest sends to the assessoria. The first person is the holder. */
export function buildConfirmationMessage(attending: boolean, people: SummaryPerson[]): string {
  const { person, date } = eventConfig;
  const when = formatNumericDate(date.iso);
  const [holder, ...companions] = people;
  const holderName = holder?.name ?? '';

  if (!attending) {
    return [
      `Olá! Infelizmente não poderei comparecer aos ${person.age} anos da ${person.name} (${when}).`,
      `Nome: ${holderName}`,
    ].join('\n');
  }

  const notes = people.filter((entry) => entry.note).map((entry) => `${entry.name}: ${entry.note}`);
  return [
    `Olá! Confirmo presença nos ${person.age} anos da ${person.name} (${when}).`,
    `Nome: ${holderName}`,
    `Acompanhantes: ${companions.map((entry) => entry.name).join(', ') || NONE}`,
    `Observações: ${notes.join('; ') || NONE}`,
  ].join('\n');
}

/** Generic opener, for guests who arrive after the online RSVP closed. */
export function buildContactMessage(): string {
  const { person } = eventConfig;
  return `Olá! Gostaria de confirmar presença nos ${person.age} anos da ${person.name}.`;
}

export const whatsappUrl = (message: string) =>
  `https://wa.me/${rsvpContact.whatsapp}?text=${encodeURIComponent(message)}`;

export const phoneUrl = `tel:+${rsvpContact.whatsapp}`;