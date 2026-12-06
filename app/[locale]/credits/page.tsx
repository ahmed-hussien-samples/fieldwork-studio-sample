import Link from 'next/link';
import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Photo credits',
  description: 'Sources and licences for the photographs used on this sample studio site.',
};

const photos = [
  { file: "Modern Pachalik Building Facade in Kelaa M'Gouna.jpg", author: 'Rachidourkia', licence: 'CC BY 4.0' },
  { file: 'A ceramics workshop at Cappadocia.jpg', author: 'Slyronit', licence: 'CC BY-SA 4.0' },
  { file: 'Bike on a snowy street in Quebec City at night.jpg', author: 'Wilfredor', licence: 'CC0' },
  { file: 'Bookshelf at Tuggeranong Library April 2025.jpg', author: 'Nick-D', licence: 'CC BY-SA 4.0' },
  { file: 'Laptop and small plant on a desk in a modern workspace during daylight hours.jpg', author: 'Shixart1985', licence: 'CC BY 2.0' },
];

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  return (
    <>
      <section className="hero" style={{ paddingBottom: '1.2rem' }}>
        <div className="wrap">
          <p className="crumbs">
            <Link href={`/${locale}`}>{ar ? 'الرئيسية' : 'Home'}</Link> / {ar ? 'حقوق الصور' : 'Photo credits'}
          </p>
          <h1 style={{ margin: '.8rem 0 1rem' }}>{ar ? 'حقوق الصور' : 'Photo credits'}</h1>
          <p className="lead">
            {ar
              ? 'كل الصور حقيقية ومن ويكيميديا كومنز بتراخيص مفتوحة. أسماء العملاء والأسعار خيالية.'
              : 'Every photo is real and comes from Wikimedia Commons under an open licence. Client names, prices and quotes are fictional.'}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: '900px' }}>
          <table className="table">
            <thead>
              <tr>
                <th>{ar ? 'الملف' : 'File'}</th>
                <th>{ar ? 'المصور' : 'Author'}</th>
                <th>{ar ? 'الترخيص' : 'Licence'}</th>
              </tr>
            </thead>
            <tbody>
              {photos.map((photo) => (
                <tr key={photo.file}>
                  <td>{photo.file}</td>
                  <td>{photo.author}</td>
                  <td dir="ltr">{photo.licence}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted" style={{ marginTop: '1rem', fontSize: '.88rem' }}>
            {ar ? 'المصدر: ' : 'Source: '}
            <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer">
              commons.wikimedia.org
            </a>
          </p>
          <Link className="cta-btn cta-btn--ghost" href={`/${locale}`} style={{ marginTop: '1.4rem' }}>
            {ar ? 'رجوع للرئيسية' : 'Back to home'}
          </Link>
        </div>
      </section>
    </>
  );
}
