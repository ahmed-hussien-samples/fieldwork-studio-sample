import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectBySlug, projects } from '@/lib/content';
import { isLocale, locales, type Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const project = projectBySlug(slug);
  if (!project) return { title: 'Not found' };
  return { title: `${project.name} — ${project.headline[locale]}`, description: project.summary[locale] };
}

const labels = {
  home: { en: 'Home', ar: 'الرئيسية' },
  work: { en: 'Work', ar: 'أعمالنا' },
  problem: { en: 'The problem', ar: 'المشكلة' },
  approach: { en: 'What we did', ar: 'اللي عملناه' },
  outcome: { en: 'What happened', ar: 'اللي حصل' },
  scope: { en: 'Scope', ar: 'نطاق العمل' },
  next: { en: 'Next project', ar: 'المشروع التالي' },
  back: { en: 'All work', ar: 'كل الأعمال' },
  cta: { en: 'Start a project like this', ar: 'ابدأ مشروع زي ده' },
};

export default async function CaseStudyPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const project = projectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="cs-head">
        <div className="wrap">
          <p className="crumbs">
            <Link href={`/${locale}`}>{labels.home[locale]}</Link> / <Link href={`/${locale}/work`}>{labels.work[locale]}</Link> /{' '}
            {project.name}
          </p>
          <h1>{project.headline[locale]}</h1>
          <p className="lead">{project.summary[locale]}</p>
          <div className="cs-facts">
            <div className="cs-fact">
              <div className="k">{labels.scope[locale]}</div>
              <div className="v">{project.scope[locale]}</div>
            </div>
            {project.facts.map((fact) => (
              <div className="cs-fact" key={fact.k.en}>
                <div className="k">{fact.k[locale]}</div>
                <div className="v">{fact.v[locale]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap cs-body">
          <div>
            <figure className="cs-figure">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.gallery[0]} alt={project.name} />
              <figcaption>
                {project.name} · {project.sector[locale]} · {project.year}
              </figcaption>
            </figure>
            <figure className="cs-figure">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.gallery[1]} alt={project.name} loading="lazy" />
              <figcaption>{project.scope[locale]}</figcaption>
            </figure>
          </div>
          <div>
            <div className="cs-block">
              <h2>{labels.problem[locale]}</h2>
              <p>{project.problem[locale]}</p>
            </div>
            <div className="cs-block">
              <h2>{labels.approach[locale]}</h2>
              <p>{project.approach[locale]}</p>
            </div>
            <div className="cs-block">
              <h2>{labels.outcome[locale]}</h2>
              <p>{project.outcome[locale]}</p>
            </div>
            <Link className="cta-btn" href={`/${locale}/contact`}>
              {labels.cta[locale]}
            </Link>
          </div>
        </div>
      </section>

      <section className="section rule-top">
        <div className="wrap">
          <p className="mono">{labels.next[locale]}</p>
          <Link href={`/${locale}/work/${next.slug}`} className="work-row" style={{ borderTop: 0 }}>
            <span className="idx">{next.index}</span>
            <span className="name">{next.name}</span>
            <span className="scope">{next.scope[locale]}</span>
            <span className="year">{next.year}</span>
          </Link>
          <p style={{ marginTop: '1.4rem' }}>
            <Link className="mono" href={`/${locale}/work`}>
              ← {labels.back[locale]}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
