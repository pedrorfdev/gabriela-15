import { useState } from 'react';
import { RSVP_LIMITS } from '@/lib/constants';
import { formatWhatsapp, toWhatsappDigits } from '@/lib/phone';
import type { RsvpPayload, RsvpPerson } from '@/lib/sheetsApi';
import { buildConfirmationMessage, whatsappUrl, type SummaryPerson } from '@/lib/whatsappLink';
import { clearDraft, useRsvpDraft } from './useRsvpDraft';
import { useRsvpSubmit } from './useRsvpSubmit';
import { validateCompanion, validateHolder } from './validation';
import {
  EMPTY_PERSON,
  INITIAL_FORM,
  type FieldErrors,
  type FormState,
  type Holder,
  type Person,
  type Screen,
} from './types';

const trimmed = (person: Person): SummaryPerson => ({ name: person.name.trim(), note: person.note.trim() });

/** Everyone who will be registered: the holder alone when declining, otherwise the holder and the companions. */
function listPeople(form: FormState): SummaryPerson[] {
  const holder = trimmed(form.holder);
  return form.attending ? [holder, ...form.companions.map(trimmed)] : [holder];
}

function buildPayload(groupId: string, form: FormState): RsvpPayload {
  const [holder, ...companions] = listPeople(form);
  const people: RsvpPerson[] = [
    { ...holder, role: 'holder', attending: form.attending },
    ...companions.map((companion): RsvpPerson => ({ ...companion, role: 'companion', attending: true })),
  ];
  return { groupId, whatsapp: toWhatsappDigits(form.holder.whatsapp), people };
}

export function useRsvpWizard() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const { groupId } = useRsvpDraft(form, setForm);
  const { status, failure, submit, pretendSuccess, reset } = useRsvpSubmit();

  const patch = (changes: Partial<FormState>) => setForm((current) => ({ ...current, ...changes }));

  /** Shows the errors (or clears them) and tells the caller whether to stop. */
  function hasBlockingErrors(found: FieldErrors): boolean {
    setErrors(found);
    return Object.keys(found).length > 0;
  }

  function updateHolder(field: keyof Holder, value: string) {
    const next = field === 'whatsapp' ? formatWhatsapp(value) : value;
    setForm((current) => ({ ...current, holder: { ...current.holder, [field]: next } }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function updateCompanion(field: keyof Person, value: string) {
    setForm((current) => ({
      ...current,
      companions: current.companions.map((person, index) =>
        index === current.companionIndex ? { ...person, [field]: value } : person,
      ),
    }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function chooseAttendance(isGoing: boolean) {
    if (hasBlockingErrors(validateHolder(form.holder))) return;
    patch({ attending: isGoing, step: isGoing ? 'count' : 'declined' });
  }

  function incrementCompanions() {
    setForm((current) =>
      current.companions.length < RSVP_LIMITS.maxCompanions
        ? { ...current, companions: [...current.companions, EMPTY_PERSON] }
        : current,
    );
  }

  function decrementCompanions() {
    setForm((current) => ({ ...current, companions: current.companions.slice(0, -1) }));
  }

  function continueFromCount() {
    patch({ companionIndex: 0, step: form.companions.length === 0 ? 'review' : 'companion' });
  }

  function nextCompanion() {
    if (hasBlockingErrors(validateCompanion(form.companions[form.companionIndex]))) return;

    if (form.companionIndex === form.companions.length - 1) patch({ step: 'review' });
    else patch({ companionIndex: form.companionIndex + 1 });
  }

  function goBack() {
    setErrors({});
    const { step, companionIndex, companions } = form;

    if (step === 'count' || step === 'declined') {
      patch({ step: 'holder' });
    } else if (step === 'companion') {
      if (companionIndex > 0) patch({ companionIndex: companionIndex - 1 });
      else patch({ step: 'count' });
    } else if (step === 'review') {
      if (companions.length > 0) patch({ companionIndex: companions.length - 1, step: 'companion' });
      else patch({ step: 'count' });
    }
  }

  async function confirm() {
    if (honeypot.trim() !== '') {
      pretendSuccess();
      return;
    }

    const succeeded = await submit(buildPayload(groupId, form));
    if (succeeded) clearDraft();
  }

  const people = listPeople(form);
  const message = buildConfirmationMessage(form.attending, people);
  const screen: Screen =
    status === 'sending' ? 'sending' : status === 'success' ? 'done' : status === 'error' ? 'error' : form.step;

  return {
    form,
    screen,
    errors,
    honeypot,
    failure,
    people,
    message,
    whatsappLink: whatsappUrl(message),
    setHoneypot,
    updateHolder,
    updateCompanion,
    chooseAttendance,
    incrementCompanions,
    decrementCompanions,
    continueFromCount,
    nextCompanion,
    goBack,
    confirm,
    /** From the error screen: go back to the review and keep every answer. */
    editAnswers: reset,
  };
}