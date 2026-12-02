import type { Screen } from './types';

interface StubInfo {
  numeral: string;
  caption: string;
}

const pad = (value: number) => String(value).padStart(2, '0');

/** What the ticket's stub shows on each screen. `tickets` is the holder plus the companions. */
export function getStubInfo(screen: Screen, tickets: number, companionIndex: number, attending: boolean): StubInfo {
  switch (screen) {
    case 'holder':
      return { numeral: '01', caption: 'titular' };
    case 'count':
    case 'review':
      return { numeral: pad(tickets), caption: tickets === 1 ? 'ingresso' : 'ingressos' };
    case 'companion':
      return { numeral: pad(companionIndex + 2), caption: 'acompanhante' };
    case 'declined':
      return { numeral: '—', caption: 'ausência' };
    case 'sending':
      return { numeral: '···', caption: 'enviando' };
    case 'error':
      return { numeral: '!', caption: 'não enviado' };
    case 'done':
      if (!attending) return { numeral: '—', caption: 'registrado' };
      return { numeral: pad(tickets), caption: tickets === 1 ? 'confirmado' : 'confirmados' };
  }
}