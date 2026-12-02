import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'outline' | 'text';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-action text-on-action hover:bg-action/90',
  outline: 'border border-action text-action hover:bg-action hover:text-on-action',
  text: 'text-muted hover:text-ink',
};

const BASE = 'inline-flex items-center justify-center gap-2 text-sm uppercase tracking-wide transition-colors disabled:opacity-60';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; href?: undefined };
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; href: string };

/** A button, or a link styled as one when `href` is given. */
export default function FormButton(props: ButtonProps | LinkProps) {
  const { variant = 'primary', className = '', ...rest } = props;
  const shape = variant === 'text' ? 'px-3 py-4' : 'rounded-full px-8 py-4';
  const classes = `${BASE} ${shape} ${VARIANTS[variant]} ${className}`;

  if ('href' in rest && rest.href) {
    return <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} />;
  }
  return <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} />;
}