import type { CSSProperties } from 'react';

interface PersonTicketProps {
  role: string;
  name: string;
  note?: string;
  /** Position in the list; only used to stagger the entrance. */
  index?: number;
  animated?: boolean;
}

export default function PersonTicket({ role, name, note, index = 0, animated }: PersonTicketProps) {
  const entrance = animated ? 'animate-ticket-in [animation-delay:calc(900ms_+_var(--i)*120ms)]' : '';

  return (
    <li
      style={{ '--i': index } as CSSProperties}
      className={`flex overflow-hidden rounded-xl border border-border bg-surface ${entrance}`}
    >
      <div className="flex w-24 flex-none items-center justify-center border-r-2 border-dashed border-soft bg-band px-2 py-3 text-center text-[11px] uppercase tracking-wide text-accent sm:w-28">
        {role}
      </div>
      <div className="px-4 py-3">
        <p className="text-base font-medium text-ink">{name}</p>
        <p className="text-sm text-muted">{note || 'sem observações'}</p>
      </div>
    </li>
  );
}