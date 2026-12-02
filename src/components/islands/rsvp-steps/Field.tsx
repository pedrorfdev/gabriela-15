import { useId } from 'react';

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  placeholder?: string;
  prefix?: string;
  multiline?: boolean;
  maxLength?: number;
  inputMode?: 'text' | 'tel';
  autoComplete?: string;
}

const BASE =
  'min-w-0 w-full border-0 border-b bg-transparent px-0.5 py-3 text-xl text-ink outline-none placeholder:text-muted/50 focus:border-accent';

export default function Field({
  label,
  value,
  onChange,
  error,
  hint,
  placeholder,
  prefix,
  multiline,
  maxLength,
  inputMode = 'text',
  autoComplete,
}: FieldProps) {
  const id = useId();
  const noteId = `${id}-note`;
  const className = `${BASE} ${error ? 'border-accent' : 'border-line'}`;
  const common = {
    id,
    value,
    placeholder,
    maxLength,
    'aria-invalid': Boolean(error),
    'aria-describedby': error || hint ? noteId : undefined,
  };

  return (
    <div className="mb-8 text-left">
      <label htmlFor={id} className="mb-1 block text-xs uppercase tracking-[0.12em] text-muted">
        {label}
      </label>

      <div className="flex items-end gap-3">
        {prefix && <span className="pb-3 text-xl text-muted">{prefix}</span>}
        {multiline ? (
          <textarea
            {...common}
            rows={2}
            className={`${className} min-h-18 resize-none`}
            onChange={(event) => onChange(event.target.value)}
          />
        ) : (
          <input
            {...common}
            type={inputMode === 'tel' ? 'tel' : 'text'}
            inputMode={inputMode}
            autoComplete={autoComplete}
            className={className}
            onChange={(event) => onChange(event.target.value)}
          />
        )}
      </div>

      {(error || hint) && (
        <p
          id={noteId}
          role={error ? 'alert' : undefined}
          className={`mt-2 text-sm ${error ? 'text-accent' : 'text-muted'}`}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}