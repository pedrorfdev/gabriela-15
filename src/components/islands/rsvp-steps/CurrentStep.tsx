import { RSVP_LIMITS } from '@/lib/constants';
import type { useRsvpWizard } from '@/hooks/rsvp/useRsvpWizard';
import StepCompanionCount from './StepCompanionCount';
import StepCompanionForm from './StepCompanionForm';
import StepDeclined from './StepDeclined';
import StepDone from './StepDone';
import StepError from './StepError';
import StepPersonalInfo from './StepPersonalInfo';
import StepReview from './StepReview';
import StepSending from './StepSending';

type Wizard = ReturnType<typeof useRsvpWizard>;

export default function CurrentStep({ wizard }: { wizard: Wizard }) {
  const { form } = wizard;

  switch (wizard.screen) {
    case 'holder':
      return (
        <StepPersonalInfo
          holder={form.holder}
          errors={wizard.errors}
          honeypot={wizard.honeypot}
          onChange={wizard.updateHolder}
          onHoneypotChange={wizard.setHoneypot}
          onChoose={wizard.chooseAttendance}
        />
      );
    case 'count':
      return (
        <StepCompanionCount
          count={form.companions.length}
          maxCount={RSVP_LIMITS.maxCompanions}
          onIncrement={wizard.incrementCompanions}
          onDecrement={wizard.decrementCompanions}
          onContinue={wizard.continueFromCount}
          onBack={wizard.goBack}
        />
      );
    case 'companion':
      return (
        <StepCompanionForm
          person={form.companions[form.companionIndex]}
          index={form.companionIndex}
          total={form.companions.length}
          errors={wizard.errors}
          onChange={wizard.updateCompanion}
          onNext={wizard.nextCompanion}
          onBack={wizard.goBack}
        />
      );
    case 'review':
      return <StepReview people={wizard.people} onConfirm={wizard.confirm} onBack={wizard.goBack} />;
    case 'declined':
      return <StepDeclined name={form.holder.name} onConfirm={wizard.confirm} onBack={wizard.goBack} />;
    case 'sending':
      return <StepSending />;
    case 'done':
      return <StepDone attending={form.attending} people={wizard.people} whatsappLink={wizard.whatsappLink} />;
    case 'error':
      return (
        <StepError
          reason={wizard.failure ?? 'network'}
          people={wizard.people}
          whatsappLink={wizard.whatsappLink}
          message={wizard.message}
          onRetry={wizard.confirm}
          onEdit={wizard.editAnswers}
        />
      );
  }
}