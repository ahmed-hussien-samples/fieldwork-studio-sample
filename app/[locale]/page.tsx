import Link from 'next/link';
import type { Metadata } from 'next';
import { WorkList } from '@/components/WorkList';
import { numbers, projects, services } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Fieldwork Studio — Websites that look like your business, not a template',
  description: 'Web and brand studio: fixed prices, Arabic and English, Next.js builds that stay fast on a mid-range phone.',
};

const copy = {
  kicker: { en: 'Web and brand studio, Alexandria', ar: 'استوديو مواقع وهوية، الإسكندرية' },
  h1a: { en: 'Websites that look like', ar: 'مواقع شبه' },
  h1b: { en: 'your business', ar: 'شغلك' },
  h1c: { en: ', not a template', ar: '، مش قالب جاهز' },
  lead: {
    en: 'We plan, design and build fast bilingual sites for shops, clinics, schools and studios. Small team, fixed prices, one point of contact.',
    ar: 'بنخطط ونصمم ونبني مواقع سريعة بلغتين للمحلات والعيادات والمدارس والاستوديوهات. فريق صغير، أسعار ثابتة، ونقطة تواصل واحدة.',
  },
  ctaWork: { en: 'See our work', ar: 'شوف شغلنا' },
  ctaQuote: { en: 'Get a quote', ar: 'اطلب عرض سعر' },
  metaPrice: { en: 'Fixed price', ar: 'سعر ثابت' },
  metaLang: { en: 'EN and AR', ar: 'عربي وإنجليزي' },
  metaTime: { en: '4 to 6 weeks', ar: '٤ لـ ٦ أسابيع' },
  metaStack: { en: 'Next.js, no page builders', ar: 'Next.js، من غير صفحات جاهزة' },
  caption: { en: 'Atlas Builders — gallery rebuild, 2026', ar: 'أطلس للمقاولات — إعادة بناء المعرض، ٢٠٢٦' },
  workHead: { en: 'Recent work', ar: 'شغل قريب' },
  allWork: { en: 'All four projects', ar: 'الأربع مشاريع' },
  servicesHead: { en: 'What we do', ar: 'بنعمل إيه' },
  servicesNote: {
    en: 'Four things, done properly. We do not take a project we cannot finish in the timeline we quote.',
    ar: 'أربع حاجات بنعملها صح. مش بناخد مشروع مش قادرين نخلصه في المدة اللي بنقولها.',
  },
  numbersHead: { en: 'The studio, in numbers', ar: 'الاستوديو بالأرقام' },
  quote: {
    en: 'They asked better questions than the last three agencies combined, and the site was live before the date they gave us.',
    ar: 'سألوا أسئلة أحسن من تلات وكالات قبلهم مع بعض، والموقع اتنشر قبل الميعاد اللي قالوه.',
  },
  quoteBy: { en: 'Sample client, construction', ar: 'عميل تجريبي، مقاولات' },
  ctaHead: { en: 'Have a project in mind?', ar: 'عندك مشروع؟' },
  ctaBody: {
    en: 'Send a short brief. We reply within two working days with a price, a timeline and the questions we still need answered.',
    ar: 'ابعت بريف قصير. بنرد في خلال يومين عمل بسعر ومدة والأسئلة اللي محتاجين نعرفها.',
  },
  ctaStart: { en: 'Start a project', ar: 'ابدأ مشروع' },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const l = (key: keyof typeof copy) => copy[key][locale] as string;

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="mono">{l('kicker')}</p>
              <h1>
                {l('h1a')} <em>{l('h1b')}</em>
                {l('h1c')}
              </h1>
              <p className="lead">{l('lead')}</p>
              <div style={{ display: 'flex', gap: '.7rem', flexWrap: 'wrap', marginTop: '1.6rem' }}>
                <Link className="cta-btn" href={`/${locale}/work`}>
                  {l('ctaWork')}
                </Link>
                <Link className="cta-btn cta-btn--ghost" href={`/${locale}/contact`}>
                  {l('ctaQuote')}
                </Link>
              </div>
            </div>
            <div className="hero-meta">
              <div className="row"><span>{l('metaPrice')}</span><span>01</span></div>
              <div className="row"><span>{l('metaLang')}</span><span>02</span></div>
              <div className="row"><span>{l('metaTime')}</span><span>03</span></div>
              <div className="row"><span>{l('metaStack')}</span><span>04</span></div>
            </div>
          </div>
          <figure className="hero-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/hero.jpg" alt={locale === 'ar' ? 'مشروع أطلس' : 'Atlas Builders project'} />
            <figcaption>{l('caption')}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="list-head">
            <h2>{l('workHead')}</h2>
            <Link className="mono" href={`/${locale}/work`}>{l('allWork')} →</Link>
          </div>
          <WorkList locale={locale} />
        </div>
      </section>

      <section className="section rule-top">
        <div className="wrap">
          <div className="list-head">
            <h2>{l('servicesHead')}</h2>
            <p className="mono" style={{ maxWidth: '36ch', textAlign: 'end' }}>{l('servicesNote')}</p>
          </div>
          <div className="svc-grid">
            {services.map((service) => (
              <div className="svc" key={service.num}>
                <span className="num">{service.num}</span>
                <h3>{service.name[locale]}</h3>
                <p>{service.body[locale]}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item.en}>{item[locale]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="list-head">
            <h2>{l('numbersHead')}</h2>
            <span className="mono">
              {projects.length} {locale === 'ar' ? 'مشاريع معروضة' : 'projects shown'}
            </span>
          </div>
          <div className="numbers">
            {numbers.map((number) => (
              <div className="number" key={number.value + number.label.en}>
                <strong>{number.value}</strong>
                <span>{number.label[locale]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section rule-top">
        <div className="wrap quote">
          <p className="mono">{locale === 'ar' ? 'رأي عميل' : 'Client note'}</p>
          <div>
            <blockquote>{l('quote')}</blockquote>
            <cite>{l('quoteBy')}</cite>
          </div>
        </div>
      </section>

      <section className="section rule-top">
        <div className="wrap" style={{ display: 'grid', gap: '1rem', paddingBottom: '1rem' }}>
          <h2>{l('ctaHead')}</h2>
          <p className="lead">{l('ctaBody')}</p>
          <Link className="big-link" href={`/${locale}/contact`}>{l('ctaStart')} →</Link>
        </div>
      </section>
    </>
  );
}
