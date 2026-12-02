const STAGES = ['Você', 'Acompanhantes', 'Revisão'];

interface ProgressBarProps {
  stage: 1 | 2 | 3;
}

export default function ProgressBar({ stage }: ProgressBarProps) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex gap-2">
        {STAGES.map((name, index) => (
          <span
            key={name}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              index < stage ? 'bg-brand' : 'bg-brand/20'
            }`}
          />
        ))}
      </div>
      <p className="text-xs uppercase tracking-[0.15em] text-muted">
        Etapa {stage} de {STAGES.length} · {STAGES[stage - 1]}
      </p>
    </div>
  );
}