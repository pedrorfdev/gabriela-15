import type { FailureReason } from '@/lib/sheetsApi';

export type { FailureReason };

export type WizardStep = 'holder' | 'count' | 'companion' | 'review' | 'declined';
export type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

/** What the ticket shows right now: a wizard step, or the outcome of the submission. */
export type Screen = WizardStep | 'sending' | 'done' | 'error';

export interface Person {
  name: string;
  note: string;
}

export interface Holder extends Person {
  whatsapp: string; // masked, as typed: "(55) 99999-9999"
}

export interface FormState {
  holder: Holder;
  companions: Person[];
  step: WizardStep;
  companionIndex: number;
  attending: boolean;
}

export type FieldErrors = Partial<Record<keyof Holder, string>>;

export const EMPTY_PERSON: Person = { name: '', note: '' };
export const EMPTY_HOLDER: Holder = { ...EMPTY_PERSON, whatsapp: '' };

export const INITIAL_FORM: FormState = {
  holder: EMPTY_HOLDER,
  companions: [],
  step: 'holder',
  companionIndex: 0,
  attending: true,
};