'use server';

import { Resend } from 'resend';
import { z } from 'zod';
import { profile } from '@/content/profile';

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email(),
  topic: z.enum(['internship', 'project', 'collaboration', 'other']),
  message: z.string().trim().min(10).max(5000),
  locale: z.enum(['en', 'tr']).optional(),
});

export async function sendContactMessage(_prev, formData) {
  const parsed = schema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    topic: formData.get('topic'),
    message: formData.get('message'),
    locale: formData.get('locale'),
  });

  if (!parsed.success) return { status: 'invalid' };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || profile.email;

  if (!apiKey || !from) return { status: 'error' };

  const { name, email, topic, message } = parsed.data;
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `Portfolio · ${topic} · ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
  });

  if (error) return { status: 'error' };
  return { status: 'success' };
}
