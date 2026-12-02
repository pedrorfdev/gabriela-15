import type { ReactNode } from 'react';

interface TicketShellProps {
  numeral: string;
  caption: string;
  children: ReactNode;
}

// The notches bite into the ticket using the section's own background color,
// so they only work on a `bg-band` section (see RsvpSection).
export default function TicketShell({ numeral, caption, children }: TicketShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col sm:min-h-140 sm:flex-row">
      <div className="relative shrink-0 sm:w-56 lg:w-64">
        <div className="absolute inset-0 overflow-hidden rounded-t-3xl bg-linear-to-b from-band to-soft sm:rounded-l-3xl sm:rounded-tr-none">
          <div className="absolute inset-x-0 bottom-0 h-full bg-linear-to-t from-scrim to-transparent sm:h-3/5" />
        </div>

        <div className="relative z-10 flex h-16 flex-row items-center justify-center gap-3 text-on-photo sm:h-full sm:flex-col sm:justify-end sm:gap-1 sm:pb-10">
          <span className="font-display text-4xl italic leading-none sm:text-7xl">{numeral}</span>
          <span className="text-[11px] uppercase tracking-[0.16em] sm:text-xs">{caption}</span>
        </div>

        {/* Tear line: along the bottom on mobile, down the right side on desktop. */}
        <span className="absolute inset-x-5 bottom-0 border-b-2 border-dashed border-soft sm:hidden" />
        <span className="absolute inset-y-5 right-0 hidden border-r-2 border-dashed border-soft sm:block" />
        <span className="absolute -bottom-3 -left-3 size-6 rounded-full bg-band sm:-right-3 sm:-top-3 sm:bottom-auto sm:left-auto" />
        <span className="absolute -bottom-3 -right-3 size-6 rounded-full bg-band" />
      </div>

      <div className="flex flex-1 flex-col justify-center rounded-b-3xl bg-surface px-6 py-8 sm:rounded-r-3xl sm:rounded-bl-none sm:px-12 sm:py-12 lg:px-16">
        {children}
      </div>
    </div>
  );
}