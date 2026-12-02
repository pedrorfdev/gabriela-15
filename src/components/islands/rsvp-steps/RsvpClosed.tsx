import { IconBrandWhatsapp, IconPhone } from '@tabler/icons-react';
import { rsvpContact } from '@/data/rsvp';
import { buildContactMessage, phoneUrl, whatsappUrl } from '@/lib/whatsappLink';
import FormButton from './FormButton';
import StepFrame from './StepFrame';
import TicketShell from './TicketShell';

export default function RsvpClosed() {
  return (
    <TicketShell numeral="—" caption="encerrado">
      <StepFrame
        title="Respostas encerradas"
        subtitle={`O prazo para confirmar pelo site terminou. Fale direto com ${rsvpContact.name}, no ${rsvpContact.display}.`}
        footer={
          <>
            <FormButton href={whatsappUrl(buildContactMessage())} target="_blank" rel="noopener noreferrer">
              <IconBrandWhatsapp size={22} />
              Chamar no WhatsApp
            </FormButton>
            <FormButton variant="outline" href={phoneUrl}>
              <IconPhone size={20} />
              Ligar
            </FormButton>
          </>
        }
      />
    </TicketShell>
  );
}