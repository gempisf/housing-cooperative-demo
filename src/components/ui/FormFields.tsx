import { AlertCircle, CheckCircle2, ChevronDown } from 'lucide-react';
import { useRef, useEffect, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BaseProps {
  id: string;
  name: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

const inputBase =
  'w-full rounded-lg border bg-white px-4 py-3 text-base text-ink transition-colors placeholder:text-muted focus:border-brand-600 focus:ring-2 focus:ring-brand-200 focus:ring-offset-0';

const stateClass = (error?: string) => (error ? 'border-red-500' : 'border-[#798b82] hover:border-brand-400');

function FieldShell({
  id,
  label,
  required,
  error,
  hint,
  children,
}: Pick<BaseProps, 'id' | 'label' | 'required' | 'error' | 'hint'> & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-950">
        {label}
        {required && (
          <span className="ms-1 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p role="alert" id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p
          role="alert"
          id={`${id}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

interface TextFieldProps extends BaseProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  type?: 'text' | 'email' | 'tel';
  placeholder?: string;
  autoComplete?: string;
  inputMode?: 'text' | 'numeric' | 'tel' | 'email';
  /** Left-to-right content (emails, phone numbers, IDs) */
  ltr?: boolean;
}

export function TextField({
  value,
  onChange,
  onBlur,
  type = 'text',
  placeholder,
  autoComplete,
  inputMode,
  ltr,
  ...shell
}: TextFieldProps) {
  return (
    <FieldShell {...shell}>
      <input
        id={shell.id}
        name={shell.name}
        type={type}
        maxLength={type === 'email' ? 254 : type === 'tel' ? 24 : shell.name === 'nationalId' ? 14 : 100}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        dir={ltr ? 'ltr' : undefined}
        required={shell.required}
        aria-invalid={shell.error ? true : undefined}
        aria-describedby={describedBy(shell.id, shell.error, shell.hint)}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cn(inputBase, stateClass(shell.error), ltr && 'text-right')}
      />
    </FieldShell>
  );
}

interface SelectFieldProps extends BaseProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  placeholder: string;
  options: { value: string; label: string }[];
}

export function SelectField({ value, onChange, onBlur, placeholder, options, ...shell }: SelectFieldProps) {
  return (
    <FieldShell {...shell}>
      <div className="relative">
        <select
          id={shell.id}
          name={shell.name}
          value={value}
          required={shell.required}
          aria-invalid={shell.error ? true : undefined}
          aria-describedby={describedBy(shell.id, shell.error, shell.hint)}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          className={cn(
            inputBase,
            stateClass(shell.error),
            'appearance-none pe-4 ps-10',
            !value && 'text-muted',
          )}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="text-ink">
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
      </div>
    </FieldShell>
  );
}

interface TextAreaFieldProps extends BaseProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  placeholder?: string;
  rows?: number;
}

export function TextAreaField({
  value,
  onChange,
  onBlur,
  placeholder,
  rows = 5,
  ...shell
}: TextAreaFieldProps) {
  return (
    <FieldShell {...shell}>
      <textarea
        maxLength={1500}
        id={shell.id}
        name={shell.name}
        value={value}
        rows={rows}
        placeholder={placeholder}
        required={shell.required}
        aria-invalid={shell.error ? true : undefined}
        aria-describedby={describedBy(shell.id, shell.error, shell.hint)}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cn(inputBase, stateClass(shell.error), 'resize-y')}
      />
    </FieldShell>
  );
}

interface CheckboxFieldProps {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export function CheckboxField({ id, name, label, checked, onChange, error }: CheckboxFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-base leading-7">
        <input
          id={id}
          name={name}
          type="checkbox"
          required
          checked={checked}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1.5 h-5 w-5 shrink-0 rounded border-[#798b82] accent-brand-800"
        />
        <span>{label}</span>
      </label>
      {error && (
        <p
          role="alert"
          id={`${id}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

interface FormAlertProps {
  kind: 'success' | 'error';
  title: string;
  children: ReactNode;
  action?: ReactNode;
}

/** Success / error panel. Announced to screen readers via role. */
export function FormAlert({ kind, title, children, action }: FormAlertProps) {
  const success = kind === 'success';
  const feedback = useRef<HTMLDivElement>(null);
  useEffect(() => feedback.current?.focus(), []);
  return (
    <div
      ref={feedback}
      tabIndex={-1}
      role={success ? 'status' : 'alert'}
      className={cn(
        'rounded-xl border p-6',
        success ? 'border-brand-200 bg-brand-50' : 'border-red-200 bg-red-50',
      )}
    >
      <div className="flex items-start gap-3">
        {success ? (
          <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-brand-700" aria-hidden="true" />
        ) : (
          <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-red-600" aria-hidden="true" />
        )}
        <div>
          <p className="font-display text-lg font-bold text-brand-950">{title}</p>
          <div className="mt-1 space-y-2 leading-7 text-muted">{children}</div>
          {action && <div className="mt-4">{action}</div>}
        </div>
      </div>
    </div>
  );
}
