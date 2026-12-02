import { useEffect, useState } from 'react';

/**
 * True once the RSVP deadline has passed. Starts false so the server and the
 * client markup match, then checks the real clock on mount.
 */
export function useIsPastDeadline(deadlineIso: string): boolean {
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    setIsPast(Date.now() > new Date(deadlineIso).getTime());
  }, [deadlineIso]);

  return isPast;
}