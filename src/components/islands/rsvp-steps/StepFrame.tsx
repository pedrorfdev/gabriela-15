import type { ReactNode } from 'react';
import ProgressBar from './ProgressBar';

interface StepFrameProps {
  title: string;
  subtitle?: string;
  stage?: 1 | 2 | 3;
  children?: ReactNode;
  footer?: ReactNode;
}

export default function StepFrame({ title, subtitle, stage, children, footer }: StepFrameProps) {
  return (
    <div>
      {stage && <ProgressBar stage={stage} />}

      <h3 className="font-display text-4xl italic text-ink sm:text-5xl">{title}</h3>
      {subtitle && <p className="mt-3 max-w-lg text-base text-muted sm:text-lg">{subtitle}</p>}

      {children && <div className="mt-8 sm:mt-10">{children}</div>}
      {footer && <div className="mt-4 flex flex-wrap items-center gap-3">{footer}</div>}
    </div>
  );
}