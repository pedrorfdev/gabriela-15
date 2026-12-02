import { useEffect, useRef, useState } from 'react';
import type { FormState } from './types';

const STORAGE_KEY = 'gabriela15:rsvp-draft';
const MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;

interface StoredDraft {
  groupId: string;
  form: FormState;
  savedAt: number;
}

function createGroupId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `g-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function readDraft(): StoredDraft | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const draft = JSON.parse(raw) as StoredDraft;
    return Date.now() - draft.savedAt < MAX_AGE_MS ? draft : null;
  } catch {
    return null;
  }
}

function isPristine(form: FormState): boolean {
  return !form.holder.name && !form.holder.whatsapp && !form.holder.note && form.companions.length === 0;
}

export function clearDraft() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode: nothing was stored anyway.
  }
}

/**
 * Keeps the guest's answers on this device, so closing the page or a failed
 * send never costs them a retype. Also holds the id of this submission: a
 * retry reuses it, which lets the server recognize and ignore a repeat.
 */
export function useRsvpDraft(form: FormState, restore: (form: FormState) => void) {
  const [groupId, setGroupId] = useState('');
  const isLoaded = useRef(false);

  useEffect(() => {
    const draft = readDraft();
    if (draft) {
      restore(draft.form);
      setGroupId(draft.groupId);
    } else {
      setGroupId(createGroupId());
    }
    isLoaded.current = true;
  }, [restore]);

  useEffect(() => {
    if (!isLoaded.current || !groupId || isPristine(form)) return;

    try {
      const draft: StoredDraft = { groupId, form, savedAt: Date.now() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Private mode: the draft simply isn't kept.
    }
  }, [form, groupId]);

  return { groupId };
}