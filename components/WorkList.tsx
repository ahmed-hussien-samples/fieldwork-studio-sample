import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { projects } from '@/lib/content';

export function WorkList({ locale }: { locale: Locale }) {
  return (
    <div className="work">
      {projects.map((project) => (
        <Link className="work-row" key={project.slug} href={`/${locale}/work/${project.slug}`}>
          <span className="idx">{project.index}</span>
          <span className="name">{project.name}</span>
          <span className="scope">{project.scope[locale]}</span>
          <span className="year">{project.year}</span>
          <span className="peek" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.image} alt="" loading="lazy" />
          </span>
        </Link>
      ))}
    </div>
  );
}
