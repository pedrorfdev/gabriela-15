import { RSVP_LIMITS } from '@/lib/constants';
import type { FieldErrors, Person } from '@/hooks/rsvp/types';
import Field from './Field';
import FormButton from './FormButton';
import StepFrame from './StepFrame';

interface StepCompanionFormProps {
  person: Person;
  index: number;
  total: number;
  errors: FieldErrors;
  onChange: (field: keyof Person, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepCompanionForm({
  person,
  index,
  total,
  errors,
  onChange,
  onNext,
  onBack,
}: StepCompanionFormProps) {
  const isLast = index === total - 1;

  return (
    <StepFrame
      stage={2}
      title={`Acompanhante ${index + 1} de ${total}`}
      subtitle="Nome e, se houver, alguma restrição alimentar."
      footer={
        <>
          <FormButton onClick={onNext}>{isLast ? 'Revisar' : 'Próximo'}</FormButton>
          <FormButton variant="text" onClick={onBack}>
            Voltar
          </FormButton>
        </>
      }
    >
      <div className="grid gap-x-10 lg:grid-cols-2">
        <Field
          label="Nome completo"
          value={person.name}
          error={errors.name}
          placeholder="Nome do acompanhante"
          maxLength={RSVP_LIMITS.maxNameLength}
          onChange={(value) => onChange('name', value)}
        />
        <Field
          label="Observação (alergia, restrição…)"
          multiline
          value={person.note}
          placeholder="Opcional"
          maxLength={RSVP_LIMITS.maxNoteLength}
          onChange={(value) => onChange('note', value)}
        />
      </div>
    </StepFrame>
  );
}