import { IconBrandWhatsapp, IconRefresh, IconWifiOff } from '@tabler/icons-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import type { FailureReason } from '@/hooks/rsvp/types';
import { phoneUrl, type SummaryPerson } from '@/lib/whatsappLink';
import FormButton from './FormButton';
import PersonTicket from './PersonTicket';

interface StepErrorProps {
  reason: FailureReason;
  people: SummaryPerson[];
  whatsappLink: string;
  message: string;
  onRetry: () => void;
  onEdit: () => void;
}

const REASONS: Record<FailureReason, string> = {
  offline: 'Parece que você está sem internet.',
  network: 'A conexão está instável.',
  rejected: 'O envio não foi aceito agora.',
  closed: 'As confirmações pelo site foram encerradas.',
  'not-configured': 'O envio pelo site ainda não está disponível.',
};

const TEXT_LINK = 'text-sm text-accent underline underline-offset-4';

export default function StepError({ reason, people, whatsappLink, message, onRetry, onEdit }: StepErrorProps) {
  const { status, copy } = useCopyToClipboard();
  const canRetry = reason !== 'closed' && reason !== 'not-configured';
  const whatsappButton = (
    <FormButton variant={canRetry ? 'outline' : 'primary'} href={whatsappLink} target="_blank" rel="noopener noreferrer">
      <IconBrandWhatsapp size={22} />
      Enviar pelo WhatsApp
    </FormButton>
  );

  return (
    <div>
      <div role="alert" className="mb-8 animate-shake rounded-2xl border border-soft bg-band px-5 py-4">
        <p className="flex items-center gap-2 text-lg font-medium text-ink">
          <IconWifiOff size={22} className="text-accent" />
          Não conseguimos enviar agora
        </p>
        <p className="mt-2 text-base text-muted">
          {REASONS[reason]} <strong className="font-medium text-ink">Suas respostas continuam aqui</strong>, não
          precisa escrever de novo.
          {canRetry && ' Tentamos 3 vezes antes de mostrar esta tela.'}
        </p>
      </div>

      <ul className="mb-8 grid gap-3 lg:grid-cols-2">
        {people.map((person, index) => (
          <PersonTicket key={index} role={index === 0 ? 'titular' : 'acomp.'} name={person.name} note={person.note} />
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-3">
        {canRetry && (
          <FormButton onClick={onRetry}>
            <IconRefresh size={20} />
            Tentar de novo
          </FormButton>
        )}
        {whatsappButton}
      </div>

      <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="button" className={TEXT_LINK} onClick={() => copy(message)}>
          {status === 'copied' ? 'Mensagem copiada ✓' : 'Copiar mensagem'}
        </button>
        <a href={phoneUrl} className={TEXT_LINK}>
          Ligar para a assessoria
        </a>
        <button type="button" className={TEXT_LINK} onClick={onEdit}>
          Corrigir respostas
        </button>
      </p>
    </div>
  );
}