import { useRef, useState, type FormEvent } from 'react';
import type { SubmitResult } from '@/types';

export type FormErrors<T> = Partial<Record<keyof T, string>>;
export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface Options<T> {
  initialValues: T;
  validate: (values: T) => FormErrors<T>;
  onSubmit: (values: T) => Promise<SubmitResult>;
}

/** Small form state helper: validation on blur/submit, focus on first error, submit status. */
export function useForm<T extends Record<string, string | boolean>>({
  initialValues,
  validate,
  onSubmit,
}: Options<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [result, setResult] = useState<SubmitResult | null>(null);

  const setValue = (name: keyof T, value: string | boolean) => {
    const next = { ...values, [name]: value } as T;
    setValues(next);
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(next)[name] }));
  };

  const blur = (name: keyof T) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }));
  };

  const pending = useRef(false);
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending.current) return;
    const form = e.currentTarget;
    const found = validate(values);
    setErrors(found);
    setTouched(Object.keys(values).reduce((acc, k) => ({ ...acc, [k]: true }), {}));
    const firstInvalid = Object.keys(found).find((k) => found[k as keyof T]);
    if (firstInvalid) {
      setStatus('idle');
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus());
      return;
    }
    pending.current = true;
    setStatus('submitting');
    try {
      const clean = Object.fromEntries(
        Object.entries(values).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]),
      ) as T;
      const res = await onSubmit(clean);
      setValues(initialValues);
      setResult(res);
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      pending.current = false;
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setStatus('idle');
    setResult(null);
  };

  return { values, errors, status, result, setValue, blur, handleSubmit, reset };
}
