import { IconTicket } from '@tabler/icons-react';
import FormButton from './FormButton';
import StepFrame from './StepFrame';

interface StepCompanionCountProps {
  count: number;
  maxCount: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onContinue: () => void;
  onBack: () => void;
}

const ROUND_BUTTON =
  'size-14 rounded-full bg-brand/10 text-3xl text-accent transition-colors hover:bg-brand/20 disabled:opacity-40';

export default function StepCompanionCount({
  count,
  maxCount,
  onIncrement,
  onDecrement,
  onContinue,
  onBack,
}: StepCompanionCountProps) {
  const total = count + 1;

  return (
    <StepFrame
      stage={2}
      title="Vem alguém com você?"
      subtitle="Cada pessoa leva um ingresso. Conte quantos acompanhantes vêm."
      footer={
        <>
          <FormButton onClick={onContinue}>Continuar</FormButton>
          <FormButton variant="text" onClick={onBack}>
            Voltar
          </FormButton>
        </>
      }
    >
      <div className="mb-6 flex items-center gap-8">
        <button type="button" aria-label="Diminuir" className={ROUND_BUTTON} disabled={count === 0} onClick={onDecrement}>
          −
        </button>
        <span className="min-w-16 text-center font-display text-7xl text-brand" aria-live="polite">
          {count}
        </span>
        <button type="button" aria-label="Aumentar" className={ROUND_BUTTON} disabled={count >= maxCount} onClick={onIncrement}>
          +
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <IconTicket key={index} size={34} className={index === 0 ? 'text-brand' : 'text-soft'} />
        ))}
      </div>
      <p className="mb-8 mt-3 text-sm text-muted">
        você + {count} = {total} {total === 1 ? 'ingresso' : 'ingressos'}
      </p>
    </StepFrame>
  );
}