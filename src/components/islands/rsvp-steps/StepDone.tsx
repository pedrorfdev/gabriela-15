import { IconBrandWhatsapp } from '@tabler/icons-react';
import type { SummaryPerson } from '@/lib/whatsappLink';
import FormButton from './FormButton';
import PersonTicket from './PersonTicket';

interface StepDoneProps {
  attending: boolean;
  people: SummaryPerson[];
  whatsappLink: string;
}

export default function StepDone({ attending, people, whatsappLink }: StepDoneProps) {
  return (
    <div role="status">
      <div className="mb-8 flex items-center gap-5">
        <svg viewBox="0 0 84 84" fill="none" aria-hidden="true" className="size-20 flex-none sm:size-24">
          <circle
            cx="42"
            cy="42"
            r="38"
            strokeWidth="4"
            strokeDasharray="240"
            strokeDashoffset="240"
            className="animate-draw stroke-brand"
          />
          <path
            d="M26 43 l11 11 l21 -23"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="60"
            strokeDashoffset="60"
            className="animate-draw stroke-brand [animation-delay:550ms]"
          />
        </svg>
        <div>
          <h3 className="font-display text-4xl italic text-ink sm:text-5xl">
            {attending ? 'Confirmado!' : 'Recebemos sua resposta'}
          </h3>
          <p className="mt-1 text-base text-muted sm:text-lg">
            {attending ? 'Te esperamos lá.' : 'Obrigada por avisar com carinho.'}
          </p>
        </div>
      </div>

      {attending && (
        <ul className="mb-8 grid gap-3 lg:grid-cols-2">
          {people.map((person, index) => (
            <PersonTicket
              key={index}
              animated
              index={index}
              role={index === 0 ? 'titular' : 'acomp.'}
              name={person.name}
              note={person.note}
            />
          ))}
        </ul>
      )}

      <FormButton href={whatsappLink} target="_blank" rel="noopener noreferrer">
        <IconBrandWhatsapp size={22} />
        Avisar a assessoria no WhatsApp
      </FormButton>
      <p className="mt-4 max-w-lg text-sm text-muted">
        Toque para abrir o WhatsApp com a mensagem pronta. Para alterar sua resposta depois, envie de novo com o
        mesmo WhatsApp.
      </p>
    </div>
  );
}