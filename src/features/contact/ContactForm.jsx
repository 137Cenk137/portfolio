'use client';

import { useActionState } from 'react';
import { sendContactMessage } from '@/app/actions/contact';
import { pick } from '@/i18n/pick';
import { ui } from '@/content/ui';

const initialState = { status: 'idle' };

export default function ContactForm({ locale }) {
  const t = ui.contact;
  const [state, action, pending] = useActionState(sendContactMessage, initialState);
  const topics = Object.entries(t.topics);

  return (
    <form action={action} className="flex max-w-[640px] flex-col gap-5">
      <input type="hidden" name="locale" value={locale} />
      <label className="flex flex-col gap-2 text-sm text-muted">
        {pick(t.name, locale)}
        <input
          name="name"
          required
          autoComplete="name"
          className="min-h-11 rounded-md border border-line-3 bg-surface px-3 text-[15px] text-ink outline-none focus:border-muted"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-muted">
        {pick(t.email, locale)}
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="min-h-11 rounded-md border border-line-3 bg-surface px-3 text-[15px] text-ink outline-none focus:border-muted"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-muted">
        {pick(t.topic, locale)}
        <select
          name="topic"
          required
          defaultValue="internship"
          className="min-h-11 rounded-md border border-line-3 bg-surface px-3 text-[15px] text-ink outline-none focus:border-muted"
        >
          {topics.map(([value, label]) => (
            <option key={value} value={value}>
              {pick(label, locale)}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 text-sm text-muted">
        {pick(t.message, locale)}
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
        {pending ? pick(t.sending, locale) : pick(t.send, locale)}
      </button>
      {state.status === 'success' && <p className="text-sm text-accent">{pick(t.success, locale)}</p>}
      {state.status === 'invalid' && <p className="text-sm text-muted">{pick(t.invalid, locale)}</p>}
      {state.status === 'error' && <p className="text-sm text-muted">{pick(t.error, locale)}</p>}
    </form>
  );
}
