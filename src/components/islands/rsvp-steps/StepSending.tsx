import { IconLoader2 } from '@tabler/icons-react';

export default function StepSending() {
  return (
    <div role="status" className="py-10 text-center">
      <IconLoader2 size={48} className="mx-auto mb-6 animate-spin text-brand" />
      <h3 className="font-display text-4xl italic text-ink">Enviando…</h3>
      <p className="mt-3 text-base text-muted">Não feche esta página.</p>
    </div>
  );
}