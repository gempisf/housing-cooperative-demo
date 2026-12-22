import { siteConfig } from '@/data/siteConfig';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { ContactForm } from '@/components/forms/ContactForm';

const copy = siteConfig.pages.contact;
export default function ContactPage() {
  return (
    <>
      <Seo title={copy.seo.title} description={copy.seo.description} />
      <PageHero title={copy.hero.title} subtitle={copy.hero.subtitle} crumbs={[{ label: copy.hero.title }]} />

      <section className="py-10 lg:py-14">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <aside>
            <h2 className="text-2xl">قبل تعبئة النموذج</h2>
            <p className="mt-4 leading-8 text-muted">
              هذا نموذج لتجربة كتابة استفسار فقط. لا توجد قنوات اتصال معتمدة في هذه النسخة. استخدم بيانات
              افتراضية وتجنّب إدخال أي معلومات شخصية.
            </p>
          </aside>
          <div>
            <h2 className="text-2xl">{copy.form.title}</h2>
            <p className="mb-6 mt-2 text-muted">{copy.form.subtitle}</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
