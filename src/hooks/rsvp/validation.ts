import { RSVP_LIMITS } from '@/lib/constants';
import { isValidWhatsapp } from '@/lib/phone';
import type { FieldErrors, Holder, Person } from './types';

const NAME_ERROR = 'Escreva o nome completo.';
const WHATSAPP_ERROR = 'Confira o número com DDD. Ex.: (55) 99999-9999';

function isValidName(name: string): boolean {
  return name.trim().length >= RSVP_LIMITS.minNameLength;
}

export function validateHolder(holder: Holder): FieldErrors {
  const errors: FieldErrors = {};
  if (!isValidName(holder.name)) errors.name = NAME_ERROR;
  if (!isValidWhatsapp(holder.whatsapp)) errors.whatsapp = WHATSAPP_ERROR;
  return errors;
}

export function validateCompanion(person: Person): FieldErrors {
  return isValidName(person.name) ? {} : { name: NAME_ERROR };
}