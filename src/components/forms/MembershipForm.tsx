import { Loader2, Send } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { projectCities } from '@/data/projects';
import { membershipApi } from '@/services/api';
import { useForm } from '@/hooks/useForm';
import { validateMembership } from '@/utils/validation';
import type { MembershipFormValues } from '@/types';
import { Button } from '@/components/ui/Button';
import { CheckboxField, FormAlert, SelectField, TextAreaField, TextField } from '@/components/ui/FormFields';

const initialValues: MembershipFormValues = {
  fullName: '',
  nationalId: '',
  phone: '',
  email: '',
  city: '',
  familySize: '',
  housingType: '',
  notes: '',
  agree: false,
};

export function MembershipForm() {
  const copy = siteConfig.pages.membership.form;
  const f = siteConfig.forms.membership;
  const form = useForm<MembershipFormValues>({
    initialValues,
    validate: validateMembership,
    onSubmit: membershipApi.submit,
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
          id="m-fullName"
          name="fullName"
          label={f.fullName.label}
          placeholder={f.fullName.placeholder}
          required
          autoComplete="off"
          value={values.fullName}
          error={errors.fullName}
          onChange={(v) => form.setValue('fullName', v)}
          onBlur={() => form.blur('fullName')}
        />
        <TextField
          id="m-nationalId"
          name="nationalId"
          label={f.nationalId.label}
          placeholder={f.nationalId.placeholder}
          required
          ltr
          inputMode="numeric"
          value={values.nationalId}
          error={errors.nationalId}
          onChange={(v) => form.setValue('nationalId', v)}
          onBlur={() => form.blur('nationalId')}
        />
        <TextField
          id="m-phone"
          name="phone"
          type="tel"
          label={f.phone.label}
          placeholder={f.phone.placeholder}
          required
          ltr
          inputMode="tel"
          autoComplete="off"
          value={values.phone}
          error={errors.phone}
          onChange={(v) => form.setValue('phone', v)}
          onBlur={() => form.blur('phone')}
        />
        <TextField
          id="m-email"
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
        <SelectField
          id="m-city"
          name="city"
          label={f.city.label}
          placeholder={f.city.placeholder}
          required
          value={values.city}
          error={errors.city}
          options={projectCities.map((c) => ({ value: c, label: c }))}
          onChange={(v) => form.setValue('city', v)}
          onBlur={() => form.blur('city')}
        />
        <SelectField
          id="m-familySize"
          name="familySize"
          label={f.familySize.label}
          placeholder={f.familySize.placeholder}
          required
          value={values.familySize}
          error={errors.familySize}
          options={f.familySize.options.map((o) => ({ value: o, label: o }))}
          onChange={(v) => form.setValue('familySize', v)}
          onBlur={() => form.blur('familySize')}
        />
      </div>

      <SelectField
        id="m-housingType"
        name="housingType"
        label={f.housingType.label}
        placeholder={f.housingType.placeholder}
        required
        value={values.housingType}
        error={errors.housingType}
        options={f.housingType.options}
        onChange={(v) => form.setValue('housingType', v)}
        onBlur={() => form.blur('housingType')}
      />
      <TextAreaField
        id="m-notes"
        name="notes"
        label={f.notes.label}
        placeholder={f.notes.placeholder}
        rows={4}
        value={values.notes}
        onChange={(v) => form.setValue('notes', v)}
        onBlur={() => form.blur('notes')}
      />
      <CheckboxField
        id="m-agree"
        name="agree"
        label={f.agree}
        checked={values.agree}
        error={errors.agree}
        onChange={(v) => form.setValue('agree', v)}
      />

      <div className="flex flex-wrap items-center gap-4 pt-2">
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
        {siteConfig.isDemo && <p className="text-sm text-muted">{copy.privacy}</p>}
      </div>
    </form>
  );
}
