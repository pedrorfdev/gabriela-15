export type FailureReason = 'offline' | 'network' | 'rejected' | 'closed' | 'not-configured';

export interface RsvpPerson {
  name: string;
  role: 'holder' | 'companion';
  attending: boolean;
  note: string;
}

export interface RsvpPayload {
  groupId: string;
  whatsapp: string; // digits with country code; belongs to the holder
  people: RsvpPerson[];
}

export type SubmitResult = { ok: true } | { ok: false; reason: FailureReason };

const ENDPOINT = import.meta.env.PUBLIC_SHEETS_URL as string | undefined;
const SIMULATED_DELAY_MS = 900;

/**
 * Dev-only stand-in so every state can be seen without a backend.
 * Add ?rsvpSimulate=error or ?rsvpSimulate=closed to the URL to force a failure.
 * Only used while PUBLIC_SHEETS_URL is empty.
 */
async function simulate(payload: RsvpPayload): Promise<SubmitResult> {
  console.info('[rsvp] simulated submit', payload);
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));

  const mode = new URLSearchParams(window.location.search).get('rsvpSimulate');
  if (mode === 'error') return { ok: false, reason: 'network' };
  if (mode === 'closed') return { ok: false, reason: 'closed' };
  return { ok: true };
}

/** What the Apps Script answers in `error`: closed is final, busy/server are temporary, the rest is a refusal. */
function toFailure(error?: string): FailureReason {
  if (error === 'closed') return 'closed';
  if (error === 'busy' || error === 'server') return 'network';
  return 'rejected';
}

/**
 * Sends one RSVP to the Apps Script web app. The body goes as text/plain on
 * purpose: Apps Script can't answer a CORS preflight, and application/json
 * would trigger one.
 */
export async function submitRsvp(payload: RsvpPayload): Promise<SubmitResult> {
  if (!navigator.onLine) return { ok: false, reason: 'offline' };
  if (!ENDPOINT) return import.meta.env.DEV ? simulate(payload) : { ok: false, reason: 'not-configured' };

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'rsvp', ...payload }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };

    return data.ok ? { ok: true } : { ok: false, reason: toFailure(data.error) };
  } catch {
    return { ok: false, reason: 'network' };
  }
}