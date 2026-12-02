import { IconLock } from '@tabler/icons-react';
import type { SummaryPerson } from '@/lib/whatsappLink';
import FormButton from './FormButton';
import PersonTicket from './PersonTicket';
import StepFrame from './StepFrame';

interface StepReviewProps {
  people: SummaryPerson[];
  onConfirm: () => void;
  onBack: () => void;
}

export default function StepReview({ people, onConfirm, onBack }: StepReviewProps) {
  return (
    <StepFrame
      stage={3}
      title="Confira antes de enviar"
      subtitle="Um ingresso por pessoa. Se algo estiver errado, volte e corrija."
      footer={
        <>
          <FormButton onClick={onConfirm}>
            Confirmar presença de {people.length} {people.length === 1 ? 'pessoa' : 'pessoas'}
          </FormButton>
          <FormButton variant="text" onClick={onBack}>
            Voltar
          </FormButton>
        </>
      }
    >
      <ul className="mb-4 grid gap-3 lg:grid-cols-2">
        {people.map((person, index) => (
          <PersonTicket key={index} role={index === 0 ? 'titular' : 'acomp.'} name={person.name} note={person.note} />
        ))}
      </ul>
      <p className="mb-6 flex items-center gap-2 text-sm text-muted">
        <IconLock size={16} />
        Suas respostas ficam guardadas neste aparelho até o envio.
      </p>
    </StepFrame>
  );
}