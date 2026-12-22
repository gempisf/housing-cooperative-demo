import { isValidPhoneNumber } from 'libphonenumber-js/min';
import { siteConfig } from '@/data/siteConfig';
import type { ContactFormValues, MembershipFormValues } from '@/types';
import type { FormErrors } from '@/hooks/useForm';

const msg = siteConfig.forms.validation;

const toLatinDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

export function isEmail(input: string) {
  const s = input.trim();
  return (
    s.length <= 254 &&
    s.split('@')[0].length <= 64 &&
    /^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(s)
  );
}
export function isPhone(input: string) {
  const s = toLatinDigits(input.trim()).replace(/^00/, '+');
  return /^\+?\d(?:[ -]?\d){7,14}$/.test(s) && isValidPhoneNumber(s, 'SY');
}
const isNationalId = (s: string) => /^[0-9]{8,14}$/.test(toLatinDigits(s).replace(/\s/g, ''));
const hasTwoWords = (s: string) => s.trim().split(/\s+/).filter(Boolean).length >= 2;

export function validateMembership(v: MembershipFormValues): FormErrors<MembershipFormValues> {
  const e: FormErrors<MembershipFormValues> = {};
  if (!v.fullName.trim()) e.fullName = msg.required;
  else if (!hasTwoWords(v.fullName)) e.fullName = msg.fullName;
  if (!v.nationalId.trim()) e.nationalId = msg.required;
  else if (!isNationalId(v.nationalId)) e.nationalId = msg.nationalId;
  if (!v.phone.trim()) e.phone = msg.required;
  else if (!isPhone(v.phone)) e.phone = msg.phone;
  if (!v.email.trim()) e.email = msg.required;
  else if (!isEmail(v.email)) e.email = msg.email;
  if (!v.city) e.city = msg.required;
  if (!v.familySize) e.familySize = msg.required;
  if (!v.housingType) e.housingType = msg.required;
  if (!v.agree) e.agree = msg.agree;
  return e;
}

export function validateContact(v: ContactFormValues): FormErrors<ContactFormValues> {
  const e: FormErrors<ContactFormValues> = {};
  if (!v.name.trim()) e.name = msg.required;
  if (!v.email.trim()) e.email = msg.required;
  else if (!isEmail(v.email)) e.email = msg.email;
  if (v.phone.trim() && !isPhone(v.phone)) e.phone = msg.phone;
  if (!v.subject) e.subject = msg.required;
  if (!v.message.trim()) e.message = msg.required;
  else if (v.message.trim().length < 10) e.message = msg.message;
  return e;
}
