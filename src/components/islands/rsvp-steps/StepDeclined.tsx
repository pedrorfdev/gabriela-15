import FormButton from './FormButton';
import StepFrame from './StepFrame';

interface StepDeclinedProps {
  name: string;
  onConfirm: () => void;
  onBack: () => void;
}

export default function StepDeclined({ name, onConfirm, onBack }: StepDeclinedProps) {
  const firstName = name.trim().split(' ')[0];

  return (
    <StepFrame
      title={`Vamos sentir sua falta, ${firstName}`}
      subtitle="Obrigada por avisar com carinho. Se mudar de ideia, é só enviar de novo com o mesmo WhatsApp."
      footer={
        <>
          <FormButton onClick={onConfirm}>Confirmar ausência</FormButton>
          <FormButton variant="text" onClick={onBack}>
            Voltar
          </FormButton>
        </>
      }
    />
  );
}