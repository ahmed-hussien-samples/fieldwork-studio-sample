import Link from 'next/link';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Send a short brief and get a fixed price, a timeline and the open questions within two working days.',
};

const copy = {
  crumb: { en: 'Contact', ar: 'تواصل' },
  title: { en: 'Tell us what you need', ar: 'قولنا محتاج إيه' },
  lead: {
    en: 'The more specific the brief, the more useful our first reply. Two lines is enough to start; we will ask the rest on a call.',
    ar: 'كل ما البريف يكون أدق، أول رد بيكون أنفع. سطرين كفاية للبداية؛ والباقي بنسأله في مكالمة.',
  },
  formHead: { en: 'The brief', ar: 'البريف' },
  detailsHead: { en: 'Direct', ar: 'مباشر' },
  email: { en: 'Email', ar: 'الإيميل' },
  phone: { en: 'Phone', ar: 'تليفون' },
  hours: { en: 'Hours', ar: 'المواعيد' },
  hoursV: { en: 'Sunday to Thursday, 10:00 - 18:00 (EET)', ar: 'السبت للخميس، ١٠:٠٠ - ١٨:٠٠ (توقيت القاهرة)' },
  studio: { en: 'Studio', ar: 'الاستوديو' },
  studioV: { en: 'Studio 3, Sample Building, Alexandria (fictional)', ar: 'استوديو ٣، مبنى تجريبي، الإسكندرية (خيالي)' },
  respHead: { en: 'What happens next', ar: 'بيحصل إيه بعد كده' },
  resp: [
    { en: 'We read the brief and reply within two working days.', ar: 'بنقرا البريف وبنرد في خلال يومين عمل.' },
    { en: 'A 30-minute call, no slide deck.', ar: 'مكالمة ٣٠ دقيقة، من غير عرض تقديمي.' },
    { en: 'A one-page proposal with a fixed price and dates.', ar: 'عرض من صفحة واحدة بسعر ثابت ومواعيد.' },
  ],
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  return (
    <>
      <section className="hero" style={{ paddingBottom: '1.4rem' }}>
        <div className="wrap">
          <p className="crumbs">
            <Link href={`/${locale}`}>{locale === 'ar' ? 'الرئيسية' : 'Home'}</Link> / {copy.crumb[locale]}
          </p>
          <h1 style={{ margin: '.8rem 0 1rem' }}>{copy.title[locale]}</h1>
          <p className="lead">{copy.lead[locale]}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <div>
            <h2 style={{ marginBottom: '1rem' }}>{copy.formHead[locale]}</h2>
            <ContactForm locale={locale} />
          </div>
          <div>
            <h2 style={{ marginBottom: '1rem' }}>{copy.detailsHead[locale]}</h2>
            <div className="stack">
              <div>
                <div className="mono">{copy.email[locale]}</div>
                <a className="big-link" href="mailto:hello@example.com" style={{ fontSize: 'clamp(1.2rem,2.4vw,1.8rem)' }}>
                  hello@example.com
                </a>
              </div>
              <div>
                <div className="mono">{copy.phone[locale]}</div>
                <a href="tel:+201000000003" dir="ltr" style={{ fontSize: '1.1rem' }}>
                  +20 100 000 0003
                </a>
              </div>
              <div>
                <div className="mono">{copy.hours[locale]}</div>
                <p>{copy.hoursV[locale]}</p>
              </div>
              <div>
                <div className="mono">{copy.studio[locale]}</div>
                <p>{copy.studioV[locale]}</p>
              </div>
            </div>
            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ marginBottom: '.7rem' }}>{copy.respHead[locale]}</h3>
              <ol style={{ margin: 0, paddingInlineStart: '1.1rem', color: 'var(--ink-2)', display: 'grid', gap: '.4rem' }}>
                {copy.resp.map((step) => (
                  <li key={step.en}>{step[locale]}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
