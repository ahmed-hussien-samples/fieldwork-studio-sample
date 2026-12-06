import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';

const copy = {
  work: { en: 'Work', ar: 'أعمالنا' },
  services: { en: 'Services', ar: 'الخدمات' },
  about: { en: 'About', ar: 'عننا' },
  contact: { en: 'Contact', ar: 'تواصل' },
  start: { en: 'Start a project', ar: 'ابدأ مشروع' },
  sub: { en: 'Studio', ar: 'استوديو' },
  dark: { en: 'Dark', ar: 'ليلي' },
  light: { en: 'Light', ar: 'نهاري' },
  switchTo: { en: 'ع', ar: 'EN' },
};

export function Header({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <header className="bar">
      <div className="wrap bar-inner">
        <Link className="brand" href={`/${locale}`}>
          <span className="dot" aria-hidden="true" />
          Fieldwork
          <span className="brand-sub">{l('sub')}</span>
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href={`/${locale}/work`}>{l('work')}</Link>
          <Link href={`/${locale}/services`}>{l('services')}</Link>
          <Link href={`/${locale}/about`}>{l('about')}</Link>
          <Link href={`/${locale}/contact`}>{l('contact')}</Link>
        </nav>
        <div className="tools">
          <LocaleSwitch locale={locale} label={l('switchTo')} />
          <ThemeToggle dark={l('dark')} light={l('light')} />
          <Link className="cta-btn" href={`/${locale}/contact`}>
            {l('start')}
          </Link>
        </div>
      </div>
    </header>
  );
}
