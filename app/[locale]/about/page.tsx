import Link from 'next/link';
import type { Metadata } from 'next';
import { numbers } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'About',
  description: 'A six-person studio in Alexandria: who we are, how we work, and what we will not do.',
};

const copy = {
  crumb: { en: 'About', ar: 'عننا' },
  title: { en: 'A studio of six, and a short list of rules', ar: 'استوديو من ستة، وقائمة قصيرة من القواعد' },
  lead: {
    en: 'Fieldwork started in 2021 as two freelancers sharing a desk in Alexandria. We now run six people, take four to six projects a year, and turn down more than we take.',
    ar: 'فيلدورك بدأ سنة ٢٠٢١ كفريلانسرز اتنين بيتشاركوا مكتب في الإسكندرية. دلوقتي إحنا ستة، بناخد ٤ لـ ٦ مشاريع في السنة، وبنرفض أكتر مما بناخد.',
  },
  storyHead: { en: 'How we got here', ar: 'وصلنا إزاي' },
  story: {
    en: 'The first three projects were built with a page builder, and all three broke within a year. That is why everything since is written by hand: a Next.js site with a content file a client can edit is easier to keep alive than a stack of plugins. We still do the small jobs, because that is how a shop learns to trust you.',
    ar: 'أول تلات مشاريع اتبنوا بصفحات جاهزة، وتلاتتهم بوظوا في أقل من سنة. عشان كده كل حاجة بعدها مكتوبة بالإيد: موقع Next.js بملف محتوى العميل يقدر يعدله أسهل في البقاء من كومة بلجنات. لسه بنعمل الشغل الصغير، لأن ده اللي بيخلي المحل يثق فيك.',
  },
  rulesHead: { en: 'What we will not do', ar: 'اللي مش بنعمله' },
  rules: [
    { en: 'Take a project we cannot finish in the quoted weeks.', ar: 'ناخد مشروع مش قادرين نخلصه في الأسابيع اللي قولناها.' },
    { en: 'Ship a page full of lorem ipsum and call it a design.', ar: 'نسلّم صفحة مليانة كلام فاضي ونسميها تصميم.' },
    { en: 'Use a stock template and change the logo colour.', ar: 'نستخدم قالب جاهز ونغيّر لون اللوجو.' },
    { en: 'Hide the real price behind a discovery call.', ar: 'نخبي السعر الحقيقي ورا مكالمة استكشاف.' },
  ],
  teamHead: { en: 'The team', ar: 'الفريق' },
  team: [
    { n: 'Nour Adel', r: { en: 'Design and brand', ar: 'تصميم وهوية' }, b: { en: 'Draws the marks and the page grids. Checks every Arabic layout herself.', ar: 'بترسم العلامات وشبكات الصفحات. بتراجع كل تخطيط عربي بنفسها.' } },
    { n: 'Tarek Fouad', r: { en: 'Front end', ar: 'فرونت إند' }, b: { en: 'Builds in Next.js. Keeps a performance budget on every project.', ar: 'بيبني بـ Next.js. بيحافظ على ميزانية أداء في كل مشروع.' } },
    { n: 'Mariam Zaki', r: { en: 'Content and client', ar: 'محتوى وعملاء' }, b: { en: 'Writes the copy with you and answers the phone after launch.', ar: 'بتكتب الكلام معاك وبترد على التليفون بعد الإطلاق.' } },
  ],
  numbersHead: { en: 'In numbers', ar: 'بالأرقام' },
  cta: { en: 'Work with us', ar: 'اشتغل معانا' },
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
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
            <h2 style={{ marginBottom: '.8rem' }}>{copy.storyHead[locale]}</h2>
            <p className="lead">{copy.story[locale]}</p>
          </div>
          <div>
            <h3 style={{ marginBottom: '.8rem' }}>{copy.rulesHead[locale]}</h3>
            <div className="qa">
              {copy.rules.map((rule) => (
                <div key={rule.en} style={{ borderBottom: '1px solid var(--line)', padding: '.7rem 0', display: 'flex', gap: '.7rem' }}>
                  <span className="accent">—</span>
                  <span style={{ color: 'var(--ink-2)', fontSize: '.95rem' }}>{rule[locale]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section rule-top">
        <div className="wrap">
          <div className="list-head">
            <h2>{copy.teamHead[locale]}</h2>
          </div>
          <div className="svc-grid">
            {copy.team.map((person) => (
              <div className="svc" key={person.n}>
                <h3>{person.n}</h3>
                <p style={{ color: 'var(--accent)', fontSize: '.82rem', marginTop: '.3rem' }}>{person.r[locale]}</p>
                <p style={{ marginTop: '.7rem' }}>{person.b[locale]}</p>
              </div>
            ))}
            <div className="svc">
              <h3>{locale === 'ar' ? 'وثلاثة آخرين' : 'And three more'}</h3>
              <p style={{ marginTop: '.7rem' }}>
                {locale === 'ar'
                  ? 'مطور تاني، مصمم حركة، وشخص بيجهز الصور والتراخيص لكل مشروع.'
                  : 'A second developer, a motion designer, and the person who clears image licences for every project.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="numbers">
            {numbers.map((number) => (
              <div className="number" key={number.value + number.label.en}>
                <strong>{number.value}</strong>
                <span>{number.label[locale]}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2rem' }}>
            <Link className="big-link" href={`/${locale}/contact`}>{copy.cta[locale]} →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
