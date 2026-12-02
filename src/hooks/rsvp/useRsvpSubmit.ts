import { useRef, useState } from 'react';
import { submitRsvp, type FailureReason, type RsvpPayload } from '@/lib/sheetsApi';
import type { SubmitStatus } from './types';

// Waits before each automatic retry (so three attempts in total). Shorter in development.
const RETRY_DELAYS_MS = import.meta.env.DEV ? [300, 600] : [2000, 5000];
const RETRYABLE: FailureReason[] = ['offline', 'network'];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function useRsvpSubmit() {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [failure, setFailure] = useState<FailureReason | null>(null);
  const isBusy = useRef(false);

  /** Sends the answers, retrying on its own when the problem looks temporary. Resolves true on success. */
  async function submit(payload: RsvpPayload): Promise<boolean> {
    if (isBusy.current) return false;
    isBusy.current = true;
    setStatus('sending');
    setFailure(null);

    try {
      let result = await submitRsvp(payload);
      for (const delay of RETRY_DELAYS_MS) {
        if (result.ok || !RETRYABLE.includes(result.reason)) break;
        await wait(delay);
        result = await submitRsvp(payload);
      }

      if (result.ok) {
        setStatus('success');
        return true;
      }
      setFailure(result.reason);
      setStatus('error');
      return false;
    } finally {
      isBusy.current = false;
    }
  }

  /** A filled honeypot gets a fake success, so bots learn nothing. */
  function pretendSuccess() {
    setStatus('success');
  }

  function reset() {
    setStatus('idle');
    setFailure(null);
  }

  return { status, failure, submit, pretendSuccess, reset };
}