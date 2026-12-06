'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';

export function ContactForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';
  const budgets = ar
    ? ['أقل من ١٥ ألف', '١٥ – ٣٠ ألف', '٣٠ – ٦٠ ألف', 'أكتر من ٦٠ ألف', 'مش محدد']
    : ['Under EGP 15k', 'EGP 15k – 30k', 'EGP 30k – 60k', 'Over EGP 60k', 'Not sure yet'];

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="name">{ar ? 'الاسم' : 'Name'}</label>
        <input id="name" required placeholder={ar ? 'الاسم الكامل' : 'Full name'} />
      </div>
      <div className="field">
        <label htmlFor="email">{ar ? 'الإيميل' : 'Email'}</label>
        <input id="email" type="email" required placeholder="you@example.com" dir="ltr" />
      </div>
      <div className="field">
        <label htmlFor="company">{ar ? 'الشركة' : 'Company'}</label>
        <input id="company" placeholder={ar ? 'اسم الشركة أو المشروع' : 'Company or project name'} />
      </div>
      <div className="field">
        <label htmlFor="budget">{ar ? 'الميزانية' : 'Budget'}</label>
        <select id="budget" defaultValue={budgets[4]}>
          {budgets.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="brief">{ar ? 'المشروع في سطرين' : 'The project, in two lines'}</label>
        <textarea id="brief" rows={5} required placeholder={ar ? 'إيه اللي محتاجه، ومين الجمهور، وإمتى تحب تبدأ' : 'What you need, who it is for, and when you want to start'} />
      </div>
      <button className="cta-btn" type="submit">
        {ar ? 'ابعت البريف' : 'Send the brief'}
      </button>
      {sent ? (
        <p className="form-ok show" role="status">
          {ar
            ? 'وصل البريف. بنرد في يوم عمل. (نموذج تجريبي، مفيش بيانات اتبعتت.)'
            : 'Brief received. We reply within one working day. (Sample form: nothing was sent.)'}
        </p>
      ) : null}
    </form>
  );
}
