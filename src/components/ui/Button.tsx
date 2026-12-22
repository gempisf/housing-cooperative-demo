import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'light' | 'ghost' | 'outlineLight';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  /** Internal route (renders a router Link) */
  to?: string;
  /** Adds a directional arrow (points left in RTL = "forward") */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

const base =
  'action group inline-flex items-center justify-center gap-2 rounded-lg font-semibold disabled:pointer-events-none disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-brand-800 text-white hover:bg-brand-700',
  secondary:
    'bg-white text-brand-900 ring-1 ring-inset ring-brand-200 hover:bg-brand-50 hover:ring-brand-400',
  light: 'bg-white text-brand-900 hover:bg-brand-100',
  ghost: 'text-brand-800 hover:bg-brand-50',
  outlineLight: 'text-white ring-1 ring-inset ring-white/35 hover:bg-white/10',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-[15px]',
  lg: 'px-7 py-3.5 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  to,
  arrow,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {children}
      {arrow && <ArrowLeft className="h-4 w-4 forward-arrow" aria-hidden="true" />}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
