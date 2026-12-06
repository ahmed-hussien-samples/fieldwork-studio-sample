import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

const copy = {
  blurb: {
    en: 'A small web and brand studio in Alexandria. Fixed prices, one point of contact, no page builders.',
    ar: 'استوديو صغير للمواقع والهوية في الإسكندرية. أسعار ثابتة، نقطة تواصل واحدة، ومن غير صفحات جاهزة.',
  },
  pages: { en: 'Pages', ar: 'الصفحات' },
  work: { en: 'Work', ar: 'أعمالنا' },
  services: { en: 'Services', ar: 'الخدمات' },
  about: { en: 'About', ar: 'عننا' },
  contact: { en: 'Contact', ar: 'تواصل' },
  credits: { en: 'Photo credits', ar: 'حقوق الصور' },
  contactH: { en: 'Contact', ar: 'تواصل' },
  hours: { en: 'Hours', ar: 'المواعيد' },
  hoursV: { en: 'Sun to Thu, 10:00 - 18:00', ar: 'السبت للخميس، ١٠:٠٠ - ١٨:٠٠' },
  address: { en: 'Studio 3, Sample Building, Alexandria (fictional)', ar: 'استوديو ٣، مبنى تجريبي، الإسكندرية (خيالي)' },
  note: {
    en: 'Sample template: every name, price, person and review here is made-up placeholder content. Photos are real and openly licensed.',
    ar: 'قالب تجريبي: كل اسم وسعر وشخص ومراجعة هنا محتوى خيالي. الصور حقيقية بترخيص مفتوح.',
  },
};

export function Footer({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="brand" style={{ marginBottom: '.7rem' }}>
              <span className="dot" aria-hidden="true" />
              Fieldwork
            </div>
            <p className="muted" style={{ maxWidth: '34ch' }}>
              {l('blurb')}
            </p>
          </div>
          <div>
            <h4>{l('pages')}</h4>
            <ul>
              <li>
                <Link href={`/${locale}/work`}>{l('work')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/services`}>{l('services')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/about`}>{l('about')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/credits`}>{l('credits')}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{l('contactH')}</h4>
            <ul>
              <li>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </li>
              <li>
                <a href="tel:+201000000003" dir="ltr">
                  +20 100 000 0003
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{l('hours')}</h4>
            <ul>
              <li>{l('hoursV')}</li>
              <li>{l('address')}</li>
            </ul>
          </div>
        </div>
        <div className="sample-note">{l('note')}</div>
        <div className="foot-bottom">
          <span>© 2026 Fieldwork Studio</span>
          <span>{locale === 'ar' ? 'قالب من صنع أحمد حسين' : 'Template by Ahmed Hussien'}</span>
        </div>
      </div>
    </footer>
  );
}
