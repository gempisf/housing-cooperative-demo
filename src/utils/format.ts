import { siteConfig } from '@/data/siteConfig';

// Latin digits keep numbers consistent with form inputs. Change to 'ar-EG' for Arabic-Indic digits.
const NUMBER_LOCALE = 'ar-u-nu-latn';
const DATE_LOCALE = 'ar-u-ca-gregory-nu-latn';
const pluralRules = new Intl.PluralRules('ar');

export function formatNumber(value: number): string {
  return new Intl.NumberFormat(NUMBER_LOCALE).format(value);
}

/** Arabic expresses zero, one and two in words. Keep larger numerals separately styleable. */
export function formatCount(value: number, forms: Record<Intl.LDMLPluralRule, string>) {
  return {
    prefix: value > 2 ? formatNumber(value) + ' ' : '',
    label: forms[pluralRules.select(value)],
  };
}

export function formatCurrency(value: number): string {
  return `${formatNumber(Math.round(value))} ${siteConfig.currency}`;
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat(DATE_LOCALE, {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso));
}
