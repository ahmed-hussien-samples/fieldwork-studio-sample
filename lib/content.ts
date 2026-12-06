import type { Bi } from './i18n';

export type Project = {
  slug: string;
  index: string;
  name: string;
  sector: Bi;
  year: string;
  scope: Bi;
  headline: Bi;
  summary: Bi;
  image: string;
  gallery: string[];
  problem: Bi;
  approach: Bi;
  outcome: Bi;
  facts: { k: Bi; v: Bi }[];
};

export const projects: Project[] = [
  {
    slug: 'atlas-builders',
    index: '01',
    name: 'Atlas Builders',
    sector: { en: 'Construction', ar: 'مقاولات' },
    year: '2026',
    scope: { en: 'Website, project gallery, enquiry flow', ar: 'موقع، معرض مشاريع، طلب عرض سعر' },
    headline: { en: 'A project gallery that loads in under two seconds on mobile', ar: 'معرض مشاريع بيفتح في أقل من ثانيتين على الموبايل' },
    summary: {
      en: 'Atlas had forty site photos spread across a Facebook page and a PDF tender pack. Contractors were judging them on how fast the gallery opened.',
      ar: 'أطلس كان عندها أربعين صورة مواقع متفرقة بين صفحة فيسبوك وملف PDF للعطاءات. المقاولين كانوا بيحكموا عليها من سرعة فتح المعرض.',
    },
    image: '/img/p1.jpg',
    gallery: ['/img/p1.jpg', '/img/hero.jpg'],
    problem: {
      en: 'A 12 MB homepage, no way to filter by project type, and an enquiry form that emailed a mailbox nobody monitored.',
      ar: 'صفحة رئيسية ١٢ ميجا، مفيش تصفية بنوع المشروع، وفورم بيبعت على بريد محدش بيقراه.',
    },
    approach: {
      en: 'We rebuilt the gallery around a fixed image budget: every photo served at three sizes, lazy-loaded below the fold, and a filter by sector that works without a page reload. The enquiry form now writes to a shared inbox with a copy to the site manager.',
      ar: 'أعدنا بناء المعرض حول ميزانية صور ثابتة: كل صورة بتلات أحجام، تحميل مؤجل تحت الشاشة، وتصفية بالقطاع من غير إعادة تحميل. الفورم بقى بيبعت على بريد مشترك ونسخة لمدير الموقع.',
    },
    outcome: {
      en: 'Largest contentful paint on a mid-range Android dropped from 6.4 s to 1.8 s. Enquiries went from about three a month to eleven in the first six weeks.',
      ar: 'زمن أكبر عنصر مرئي على أندرويد متوسط نزل من ٦.٤ ثانية لـ ١.٨. الطلبات زادت من حوالي ٣ في الشهر لـ ١١ في أول ست أسابيع.',
    },
    facts: [
      { k: { en: 'Timeline', ar: 'المدة' }, v: { en: '5 weeks', ar: '٥ أسابيع' } },
      { k: { en: 'Pages', ar: 'الصفحات' }, v: { en: '9', ar: '٩' } },
      { k: { en: 'Stack', ar: 'التقنية' }, v: { en: 'Next.js, static images, Cloudflare', ar: 'Next.js، صور ثابتة، كلاودفلير' } },
    ],
  },
  {
    slug: 'souq-ceramics',
    index: '02',
    name: 'Souq Ceramics',
    sector: { en: 'Retail', ar: 'تجزئة' },
    year: '2025',
    scope: { en: 'Online shop, catalogue, enquiry checkout', ar: 'متجر أونلاين، كتالوج، طلب شراء' },
    headline: { en: 'A catalogue and enquiry flow for a workshop that sells in person', ar: 'كتالوج ومسار طلب لورشة بتبيع وش لوش' },
    summary: {
      en: 'A pottery workshop in Fustat sells at markets and takes orders on WhatsApp. They did not want a card checkout, they wanted fewer repeated questions.',
      ar: 'ورشة فخار في الفسطاط بتبيع في الأسواق وبتاخد طلبات على واتساب. مكانوش عايزين دفع بكارت، كانوا عايزين أسئلة أقل متكررة.',
    },
    image: '/img/p3.jpg',
    gallery: ['/img/p3.jpg', '/img/p4.jpg'],
    problem: {
      en: 'Every order was eight WhatsApp messages: price, size, colour, delivery, then a photo of a bank transfer.',
      ar: 'كل طلب كان ٨ رسايل واتساب: السعر، المقاس، اللون، التوصيل، وبعدين صورة تحويل بنكي.',
    },
    approach: {
      en: 'A catalogue where each piece carries its size, glaze, firing date and a single price. The basket produces one message with everything in it, so the shop can confirm in one reply.',
      ar: 'كتالوج كل قطعة فيه المقاس والجليز وتاريخ الحرق وسعر واحد. السلة بتطلع رسالة واحدة فيها كل حاجة، فالورشة تأكد في رد واحد.',
    },
    outcome: {
      en: 'Order conversations went from eight messages to two on average. The workshop stopped losing weekend orders because the reply now happens the same evening.',
      ar: 'محادثات الطلب نزلت من ٨ رسايل لـ ٢ في المتوسط. الورشة بقت مش بتخسر طلبات الويك إند لأن الرد بقى في نفس المسا.',
    },
    facts: [
      { k: { en: 'Timeline', ar: 'المدة' }, v: { en: '4 weeks', ar: '٤ أسابيع' } },
      { k: { en: 'Pieces', ar: 'القطع' }, v: { en: '64', ar: '٦٤' } },
      { k: { en: 'Stack', ar: 'التقنية' }, v: { en: 'Next.js, headless catalogue', ar: 'Next.js، كتالوج منفصل' } },
    ],
  },
  {
    slug: 'northwind-cycles',
    index: '03',
    name: 'Northwind Cycles',
    sector: { en: 'Sports', ar: 'رياضة' },
    year: '2025',
    scope: { en: 'Brand, logo, one-page launch site', ar: 'هوية، لوجو، موقع إطلاق من صفحة' },
    headline: { en: 'Logo, colour system and a one-page launch site', ar: 'لوجو ونظام ألوان وموقع إطلاق من صفحة واحدة' },
    summary: {
      en: 'Two mechanics opening a repair shop and bike-fitting studio. They needed a mark that works on a sign, a jersey and a favicon.',
      ar: 'اتنين ميكانيكية بيفتحوا ورشة تصليح واستوديو تركيب. محتاجين علامة تشتغل على لافتة وتيشيرت وفافيكون.',
    },
    image: '/img/p4.jpg',
    gallery: ['/img/p4.jpg', '/img/p5.jpg'],
    problem: {
      en: 'They had a name and a hand-drawn sketch that fell apart below 32 pixels.',
      ar: 'كان عندهم اسم ورسمة بالإيد بتضيع تحت ٣٢ بكسل.',
    },
    approach: {
      en: 'A single monoline mark built on the same 8-pixel grid as the site, one accent colour, and a launch page that answers three questions: where, when, how much for a fit.',
      ar: 'علامة مونولاين واحدة مبنية على نفس شبكة ٨ بكسل بتاعة الموقع، لون مميز واحد، وصفحة إطلاق بتجاوب على تلات أسئلة: فين، إمتى، بكام التركيب.',
    },
    outcome: {
      en: 'The mark holds at 16 pixels. The launch page brought 140 booking requests in the first month without any ad spend.',
      ar: 'العلامة واضحة عند ١٦ بكسل. صفحة الإطلاق جابت ١٤٠ طلب حجز في أول شهر من غير أي إعلانات.',
    },
    facts: [
      { k: { en: 'Timeline', ar: 'المدة' }, v: { en: '3 weeks', ar: '٣ أسابيع' } },
      { k: { en: 'Deliverables', ar: 'المخرجات' }, v: { en: 'Mark, type, colour, one page', ar: 'علامة، خط، ألوان، صفحة واحدة' } },
      { k: { en: 'Stack', ar: 'التقنية' }, v: { en: 'Next.js, SVG mark', ar: 'Next.js، علامة SVG' } },
    ],
  },
  {
    slug: 'reading-room',
    index: '04',
    name: 'The Reading Room',
    sector: { en: 'Culture', ar: 'ثقافة' },
    year: '2024',
    scope: { en: 'Events calendar, membership page', ar: 'تقويم فعاليات، صفحة عضوية' },
    headline: { en: 'A calendar that a volunteer can update without a developer', ar: 'تقويم متطوع يقدر يحدّثه من غير مبرمج' },
    summary: {
      en: 'A small library runs eight events a month and was posting them as Instagram screenshots nobody could read on a laptop.',
      ar: 'مكتبة صغيرة بتنظم ٨ فعاليات في الشهر وكانت بتنشرها سكرين شوتس إنستجرام محدش يقدر يقراها على اللابتوب.',
    },
    image: '/img/p5.jpg',
    gallery: ['/img/p5.jpg', '/img/p1.jpg'],
    problem: {
      en: 'Events lived in a spreadsheet, a WhatsApp group and a paper diary, and they disagreed with each other.',
      ar: 'الفعاليات كانت في شيت واتساب ومفكرة ورقية، ومش متفقين مع بعض.',
    },
    approach: {
      en: 'One events file that generates the site calendar, the weekly email and a printable sheet for the door. A volunteer edits one place.',
      ar: 'ملف فعاليات واحد بيولّد تقويم الموقع والإيميل الأسبوعي وورقة للباب. المتطوع بيعدّل في مكان واحد.',
    },
    outcome: {
      en: 'Event posting went from a 40-minute job to five minutes, and the site calendar has not gone stale since.',
      ar: 'نشر الفعالية بقى ٥ دقايق بدل ٤٠، وتقويم الموقع مبقاش يقدم.',
    },
    facts: [
      { k: { en: 'Timeline', ar: 'المدة' }, v: { en: '4 weeks', ar: '٤ أسابيع' } },
      { k: { en: 'Events', ar: 'الفعاليات' }, v: { en: '96 a year', ar: '٩٦ في السنة' } },
      { k: { en: 'Stack', ar: 'التقنية' }, v: { en: 'Next.js, file-based content', ar: 'Next.js، محتوى من ملف' } },
    ],
  },
];

export function projectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const services: { num: string; name: Bi; body: Bi; items: Bi[] }[] = [
  {
    num: '01',
    name: { en: 'Brand and logo', ar: 'الهوية واللوجو' },
    body: {
      en: 'A mark, colours and type that fit on a sign, a jersey and a favicon. Delivered as SVG, with the spacing rules written down.',
      ar: 'علامة وألوان وخط ينفعوا على لافتة وتيشيرت وفافيكون. بتتسلم SVG ومعاها قواعد المسافات مكتوبة.',
    },
    items: [
      { en: 'Logo and lockups', ar: 'لوجو وتركيباته' },
      { en: 'Colour and type scale', ar: 'مقياس ألوان وخطوط' },
      { en: 'Usage sheet', ar: 'ورقة استخدام' },
    ],
  },
  {
    num: '02',
    name: { en: 'Web design', ar: 'تصميم المواقع' },
    body: {
      en: 'Mobile first, in Arabic and English, light and dark. Designed in the browser so what you approve is what ships.',
      ar: 'الموبايل أولاً، بالعربي والإنجليزي، نهاري وليلي. بنصمم في المتصفح فاللي توافق عليه هو اللي بيتنشر.',
    },
    items: [
      { en: 'Page structure and copy', ar: 'هيكل الصفحات والكلام' },
      { en: 'Arabic RTL pass', ar: 'مراجعة عربي RTL' },
      { en: 'Design system file', ar: 'ملف نظام التصميم' },
    ],
  },
  {
    num: '03',
    name: { en: 'Development', ar: 'التطوير' },
    body: {
      en: 'React and Next.js, hosted on free or low-cost plans. Fast on a mid-range Android, not just on our laptops.',
      ar: 'React وNext.js، مستضاف على خطط مجانية أو رخيصة. سريع على أندرويد متوسط مش بس على لابتوباتنا.',
    },
    items: [
      { en: 'Next.js build', ar: 'بناء Next.js' },
      { en: 'Content editing', ar: 'تحرير المحتوى' },
      { en: 'Performance budget', ar: 'ميزانية أداء' },
    ],
  },
  {
    num: '04',
    name: { en: 'Care', ar: 'المتابعة' },
    body: {
      en: 'A monthly check, a backup, and a person to call when something breaks. No retainer you cannot leave.',
      ar: 'فحص شهري ونسخة احتياطية وشخص تتصل بيه لو حاجة باظت. مفيش عقد مش قادر تخرج منه.',
    },
    items: [
      { en: 'Uptime and error check', ar: 'فحص التشغيل والأخطاء' },
      { en: 'Content updates', ar: 'تحديثات المحتوى' },
      { en: 'Monthly note', ar: 'تقرير شهري' },
    ],
  },
];

export const numbers = [
  { value: '41', label: { en: 'Sites shipped', ar: 'موقع اتنشر' } },
  { value: '6', label: { en: 'People in the studio', ar: 'أشخاص في الاستوديو' } },
  { value: '5', label: { en: 'Weeks, typical build', ar: 'أسابيع، متوسط البناء' } },
  { value: '0', label: { en: 'Page builders', ar: 'صفحات جاهزة' } },
];
