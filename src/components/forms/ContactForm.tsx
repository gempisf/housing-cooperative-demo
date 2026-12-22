import { Loader2, Send } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { contactApi } from '@/services/api';
import { useForm } from '@/hooks/useForm';
import { validateContact } from '@/utils/validation';
import type { ContactFormValues } from '@/types';
import { Button } from '@/components/ui/Button';
import { FormAlert, SelectField, TextAreaField, TextField } from '@/components/ui/FormFields';

const initialValues: ContactFormValues = { name: '', email: '', phone: '', subject: '', message: '' };

export function ContactForm() {
  const copy = siteConfig.pages.contact.form;
  const f = siteConfig.forms.contact;
  const form = useForm<ContactFormValues>({
    initialValues,
    validate: validateContact,
    onSubmit: contactApi.send,
  });
  const { values, errors, status, result } = form;

  if (status === 'success') {
    return (
      <FormAlert
        kind="success"
        title={result?.persisted ? 'اكتملت العملية' : copy.successTitle}
        action={
          <Button variant="secondary" size="sm" onClick={form.reset}>
            {copy.another}
          </Button>
        }
      >
        {result && !result.persisted && <p className="font-medium text-brand-900">{copy.successDemo}</p>}
      </FormAlert>
    );
  }

  return (
    <form autoComplete="off" onSubmit={form.handleSubmit} noValidate className="space-y-5">
      {status === 'error' && (
        <FormAlert kind="error" title={copy.errorTitle}>
          <p>{copy.errorText}</p>
        </FormAlert>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="c-name"
          name="name"
          label={f.name.label}
          placeholder={f.name.placeholder}
          required
          autoComplete="off"
          value={values.name}
          error={errors.name}
          onChange={(v) => form.setValue('name', v)}
          onBlur={() => form.blur('name')}
        />
        <TextField
          id="c-email"
          name="email"
          type="email"
          label={f.email.label}
          placeholder={f.email.placeholder}
          required
          ltr
          inputMode="email"
          autoComplete="off"
          value={values.email}
          error={errors.email}
          onChange={(v) => form.setValue('email', v)}
          onBlur={() => form.blur('email')}
        />
        <TextField
          id="c-phone"
          name="phone"
          type="tel"
          label={f.phone.label}
          placeholder={f.phone.placeholder}
          ltr
          inputMode="tel"
          autoComplete="off"
          value={values.phone}
          error={errors.phone}
          onChange={(v) => form.setValue('phone', v)}
          onBlur={() => form.blur('phone')}
        />
        <SelectField
          id="c-subject"
          name="subject"
          label={f.subject.label}
          placeholder={f.subject.placeholder}
          required
          value={values.subject}
          error={errors.subject}
          options={f.subject.options.map((o) => ({ value: o, label: o }))}
          onChange={(v) => form.setValue('subject', v)}
          onBlur={() => form.blur('subject')}
        />
      </div>
      <TextAreaField
        id="c-message"
        name="message"
        label={f.message.label}
        placeholder={f.message.placeholder}
        required
        value={values.message}
        error={errors.message}
        onChange={(v) => form.setValue('message', v)}
        onBlur={() => form.blur('message')}
      />
      <Button type="submit" size="lg" disabled={status === 'submitting'}>
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {copy.submitting}
          </>
        ) : (
          <>
            <Send className="h-4 w-4 -scale-x-100" aria-hidden="true" />
            {copy.submit}
          </>
        )}
      </Button>
    </form>
  );
}
