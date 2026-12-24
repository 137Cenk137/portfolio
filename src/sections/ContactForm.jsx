'use client';

import { useActionState } from 'react';
import { sendContactMessage } from '@/app/actions/contact';
import { pick, useLanguage } from '@/i18n/LanguageContext';
import { ui } from '@/i18n/content';

const initialState = { status: 'idle' };

export default function ContactForm() {
  const { lang } = useLanguage();
  const t = ui.contact;
  const [state, action, pending] = useActionState(sendContactMessage, initialState);
  const topics = Object.entries(t.topics);

  return (
    <form action={action} className="flex max-w-[640px] flex-col gap-5">
      <input type="hidden" name="locale" value={lang} />
      <label className="flex flex-col gap-2 text-sm text-muted">
        {pick(t.name, lang)}
        <input
          name="name"
          required
          autoComplete="name"
          className="min-h-11 rounded-md border border-line-3 bg-surface px-3 text-[15px] text-ink outline-none focus:border-muted"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-muted">
        {pick(t.email, lang)}
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="min-h-11 rounded-md border border-line-3 bg-surface px-3 text-[15px] text-ink outline-none focus:border-muted"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-muted">
        {pick(t.topic, lang)}
        <select
          name="topic"
          required
          defaultValue="internship"
          className="min-h-11 rounded-md border border-line-3 bg-surface px-3 text-[15px] text-ink outline-none focus:border-muted"
        >
          {topics.map(([value, label]) => (
            <option key={value} value={value}>
              {pick(label, lang)}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 text-sm text-muted">
        {pick(t.message, lang)}
        <textarea
          name="message"
          required
          minLength={10}
          rows={6}
          className="rounded-md border border-line-3 bg-surface px-3 py-3 text-[15px] text-ink outline-none focus:border-muted"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-11 w-fit items-center rounded-full bg-ink px-6 text-[15px] font-medium text-ground transition-opacity hover:opacity-85 disabled:opacity-60"
      >
        {pending ? pick(t.sending, lang) : pick(t.send, lang)}
      </button>
      {state.status === 'success' && <p className="text-sm text-accent">{pick(t.success, lang)}</p>}
      {state.status === 'invalid' && <p className="text-sm text-muted">{pick(t.invalid, lang)}</p>}
      {state.status === 'error' && <p className="text-sm text-muted">{pick(t.error, lang)}</p>}
    </form>
  );
}
