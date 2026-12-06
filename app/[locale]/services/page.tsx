import Link from 'next/link';
import type { Metadata } from 'next';
import { services } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Brand, web design, development and care. Fixed-price packages with what is included and what it costs.',
};

const copy = {
  crumb: { en: 'Services', ar: 'الخدمات' },
  title: { en: 'Four services, fixed prices', ar: 'أربع خدمات بأسعار ثابتة' },
  lead: {
    en: 'Every package below has a price, a timeline and a list of what is included. If a project needs more, we say so before we start, not in an invoice afterwards.',
    ar: 'كل باقة تحت ليها سعر ومدة وقائمة باللي داخل فيها. لو المشروع محتاج أكتر، بنقول قبل ما نبدأ مش في فاتورة بعدين.',
  },
  processHead: { en: 'How a project runs', ar: 'المشروع بيمشي إزاي' },
  steps: [
    { n: '01', t: { en: 'Call, 30 minutes', ar: 'مكالمة ٣٠ دقيقة' }, b: { en: 'You describe the problem. We ask what the site has to do, who visits it and what happens when they do.', ar: 'إنت توصف المشكلة. إحنا بنسأل الموقع لازم يعمل إيه، مين بيدخله، وبيحصل إيه بعدها.' } },
    { n: '02', t: { en: 'Fixed proposal', ar: 'عرض ثابت' }, b: { en: 'A page with scope, price, dates and what is not included. Valid for 14 days.', ar: 'صفحة فيها النطاق والسعر والمواعيد واللي مش داخل. صالحة ١٤ يوم.' } },
    { n: '03', t: { en: 'Build in the open', ar: 'بناء مفتوح' }, b: { en: 'A live preview link from week one, updated weekly. You comment on the real thing, not a picture.', ar: 'لينك معاينة لايف من أول أسبوع، بيتحدّث كل أسبوع. بتعلّق على الحاجة الحقيقية مش على صورة.' } },
    { n: '04', t: { en: 'Hand over', ar: 'التسليم' }, b: { en: 'Files, accounts and a short training call so you can edit your own content.', ar: 'الملفات والحسابات ومكالمة تدريب قصيرة عشان تعدّل محتواك بنفسك.' } },
  ],
  priceHead: { en: 'Packages', ar: 'الباقات' },
  th: { name: { en: 'Package', ar: 'الباقة' }, what: { en: 'What is included', ar: 'اللي داخل' }, time: { en: 'Time', ar: 'المدة' }, price: { en: 'From', ar: 'يبدأ من' } },
  rows: [
    { n: { en: 'Landing page', ar: 'صفحة هبوط' }, w: { en: 'One page, copy, form, analytics', ar: 'صفحة واحدة، كلام، فورم، تحليلات' }, t: { en: '2 weeks', ar: 'أسبوعين' }, p: 'EGP 12,000' },
    { n: { en: 'Business site', ar: 'موقع شركة' }, w: { en: '5 to 8 pages, AR/EN, blog, contact', ar: '٥ – ٨ صفحات، عربي/إنجليزي، مدونة، تواصل' }, t: { en: '4 weeks', ar: '٤ أسابيع' }, p: 'EGP 28,000' },
    { n: { en: 'Store', ar: 'متجر' }, w: { en: 'Catalogue, cart, orders, admin', ar: 'كتالوج، سلة، طلبات، لوحة تحكم' }, t: { en: '6 weeks', ar: '٦ أسابيع' }, p: 'EGP 45,000' },
    { n: { en: 'Brand plus site', ar: 'هوية وموقع' }, w: { en: 'Logo, colour, type, then the site', ar: 'لوجو وألوان وخطوط، وبعدها الموقع' }, t: { en: '6 weeks', ar: '٦ أسابيع' }, p: 'EGP 52,000' },
  ],
  faqHead: { en: 'Questions before you commit', ar: 'أسئلة قبل ما تقرر' },
  faq: [
    { q: { en: 'Do you use WordPress?', ar: 'بتستخدموا ووردبريس؟' }, a: { en: 'No. We build with Next.js and give you a content file or a small admin panel. It is faster and there is no plugin to break.', ar: 'لأ. بنبني بـ Next.js وبناخد لك ملف محتوى أو لوحة تحكم صغيرة. أسرع ومفيش بلجن يبوظ.' } },
    { q: { en: 'Who writes the text?', ar: 'مين بيكتب الكلام؟' }, a: { en: 'You write it or we do, at EGP 600 a page. We will not fill a site with filler text and call it done.', ar: 'إنت بتكتبه أو إحنا بـ ٦٠٠ جنيه للصفحة. مش بنحط كلام فاضي ونقول خلصنا.' } },
    { q: { en: 'What about hosting?', ar: 'الاستضافة؟' }, a: { en: 'We set it up on your own account so you own it. Expect EGP 0 to 300 a month depending on traffic.', ar: 'بنظبطها على حسابك إنت عشان تملكها. متوقع من ٠ لـ ٣٠٠ جنيه في الشهر حسب الزيارات.' } },
  ],
  cta: { en: 'Get a quote', ar: 'اطلب عرض سعر' },
};

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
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
        <div className="wrap">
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

      <section className="section rule-top">
        <div className="wrap">
          <div className="list-head">
            <h2>{copy.processHead[locale]}</h2>
          </div>
          <div className="svc-grid">
            {copy.steps.map((step) => (
              <div className="svc" key={step.n}>
                <span className="num">{step.n}</span>
                <h3>{step.t[locale]}</h3>
                <p>{step.b[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="list-head">
            <h2>{copy.priceHead[locale]}</h2>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>{copy.th.name[locale]}</th>
                <th>{copy.th.what[locale]}</th>
                <th>{copy.th.time[locale]}</th>
                <th>{copy.th.price[locale]}</th>
              </tr>
            </thead>
            <tbody>
              {copy.rows.map((row) => (
                <tr key={row.n.en}>
                  <td>{row.n[locale]}</td>
                  <td>{row.w[locale]}</td>
                  <td>{row.t[locale]}</td>
                  <td dir="ltr">{row.p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section rule-top">
        <div className="wrap two">
          <h2>{copy.faqHead[locale]}</h2>
          <div className="qa">
            {copy.faq.map((item) => (
              <details key={item.q.en}>
                <summary>{item.q[locale]}</summary>
                <p>{item.a[locale]}</p>
              </details>
            ))}
            <div style={{ marginTop: '1.4rem' }}>
              <Link className="cta-btn" href={`/${locale}/contact`}>{copy.cta[locale]}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
