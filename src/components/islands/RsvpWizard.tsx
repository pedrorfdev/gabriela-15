import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { eventConfig } from '@/data/event';
import { getStubInfo } from '@/hooks/rsvp/stubInfo';
import { useIsPastDeadline } from '@/hooks/rsvp/useIsPastDeadline';
import { useRsvpWizard } from '@/hooks/rsvp/useRsvpWizard';
import { fadeInUp } from '@/lib/motion';
import CurrentStep from './rsvp-steps/CurrentStep';
import RsvpClosed from './rsvp-steps/RsvpClosed';
import TicketShell from './rsvp-steps/TicketShell';

export default function RsvpWizard() {
  const isClosed = useIsPastDeadline(eventConfig.rsvpDeadline.iso);
  const wizard = useRsvpWizard();
  const shellRef = useRef<HTMLDivElement>(null);

  // On small screens the ticket is taller than the viewport. When the screen
  // changes and its top has scrolled away, bring it back into view.
  useEffect(() => {
    const shell = shellRef.current;
    if (shell && shell.getBoundingClientRect().top < 0) {
      shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [wizard.screen, wizard.form.companionIndex]);

  if (isClosed) return <RsvpClosed />;

  const { companions, companionIndex, attending } = wizard.form;
  const stub = getStubInfo(wizard.screen, companions.length + 1, companionIndex, attending);
  const key = wizard.screen === 'companion' ? `companion-${companionIndex}` : wizard.screen;

  return (
    <div ref={shellRef}>
      <TicketShell numeral={stub.numeral} caption={stub.caption}>
        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
          >
            <CurrentStep wizard={wizard} />
          </motion.div>
        </AnimatePresence>
      </TicketShell>
    </div>
  );
}