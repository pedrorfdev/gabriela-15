import { RSVP_LIMITS } from '@/lib/constants';
import type { FieldErrors, Holder } from '@/hooks/rsvp/types';
import Field from './Field';
import FormButton from './FormButton';
import StepFrame from './StepFrame';

interface StepPersonalInfoProps {
  holder: Holder;
  errors: FieldErrors;
  honeypot: string;
  onChange: (field: keyof Holder, value: string) => void;
  onHoneypotChange: (value: string) => void;
  onChoose: (isGoing: boolean) => void;
}

export default function StepPersonalInfo({
  holder,
  errors,
  honeypot,
  onChange,
  onHoneypotChange,
  onChoose,
}: StepPersonalInfoProps) {
  return (
    <StepFrame
      stage={1}
      title="Seus dados"
      subtitle="Conta pra gente quem é você e se vem."
      footer={
        <>
          <FormButton onClick={() => onChoose(true)}>Sim, vou!</FormButton>
          <FormButton variant="outline" onClick={() => onChoose(false)}>
            Não posso
          </FormButton>
        </>
      }
    >
      <div className="grid gap-x-10 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <Field
            label="Nome completo"
            value={holder.name}
            error={errors.name}
            placeholder="Seu nome"
            maxLength={RSVP_LIMITS.maxNameLength}
            autoComplete="name"
            onChange={(value) => onChange('name', value)}
          />
        </div>
        <Field
          label="WhatsApp"
          prefix="+55"
          inputMode="tel"
          autoComplete="tel-national"
          value={holder.whatsapp}
          error={errors.whatsapp}
          hint="Só a família vê. Serve para contato e para você alterar a resposta depois."
          placeholder="(55) 99999-9999"
          onChange={(value) => onChange('whatsapp', value)}
        />
        <Field
          label="Observação (alergia, restrição…)"
          multiline
          value={holder.note}
          placeholder="Opcional"
          maxLength={RSVP_LIMITS.maxNoteLength}
          onChange={(value) => onChange('note', value)}
        />
      </div>

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Não preencha este campo
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => onHoneypotChange(event.target.value)}
          />
        </label>
      </div>
    </StepFrame>
  );
}