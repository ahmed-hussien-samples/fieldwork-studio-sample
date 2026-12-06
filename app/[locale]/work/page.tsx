import Link from 'next/link';
import type { Metadata } from 'next';
import { WorkList } from '@/components/WorkList';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Four studio projects: construction, retail, sports and culture. Scope, approach and measured outcome for each.',
};

const copy = {
  crumb: { en: 'Work', ar: 'أعمالنا' },
  title: { en: 'Work', ar: 'أعمالنا' },
  lead: {
    en: 'Four projects, each with the problem we were handed, what we changed, and what happened afterwards. Client names are fictional in this template; the build notes are the real process.',
    ar: 'أربع مشاريع، كل واحد فيه المشكلة اللي استلمناها، اللي غيّرناه، واللي حصل بعدها. أسماء العملاء خيالية في القالب ده؛ ملاحظات التنفيذ هي العملية الحقيقية.',
  },
};

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  return (
    <>
      <section className="hero" style={{ paddingBottom: '1.6rem' }}>
        <div className="wrap">
          <p className="crumbs">
            <Link href={`/${locale}`}>{locale === 'ar' ? 'الرئيسية' : 'Home'}</Link> / {copy.crumb[locale]}
          </p>
          <h1 style={{ margin: '.8rem 0 1rem' }}>{copy.title[locale]}</h1>
          <p className="lead">{copy.lead[locale]}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <WorkList locale={locale} />
        </div>
      </section>
    </>
  );
}
