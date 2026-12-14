import type { APIRoute } from 'astro';

/**
 * Contact form handler (Vercel serverless function).
 * Emails each submission through Resend's HTTP API.
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY  Resend API key (secret)
 *   CONTACT_TO      Inbox that receives the messages
 *   CONTACT_FROM    Sender on a domain verified in Resend, e.g. "Website <hello@realmosesjames.com>"
 *
 * Browsers with JavaScript get JSON; plain form posts get a 303 back to /contact.
 */
export const prerender = false;

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const LIMITS = { name: 120, email: 200, message: 5000 } as const;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reply = (ok: boolean, status: number, error?: string) =>
    wantsJson
      ? new Response(JSON.stringify(ok ? { ok } : { ok, error }), {
          status,
          headers: { 'content-type': 'application/json' },
        })
      : redirect(ok ? '/contact?sent=1' : `/contact?error=${status}`, 303);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(false, 400, 'Invalid form submission.');
  }

  const field = (k: string) => String(form.get(k) ?? '').trim();
  const name = field('name');
  const email = field('email');
  const message = field('message');

  // Honeypot filled: pretend success so bots learn nothing.
  if (field('website')) return reply(true, 200);

  if (!name || !email || !message) return reply(false, 400, 'Please fill in your name, email and message.');
  if (!EMAIL.test(email)) return reply(false, 400, 'Please enter a valid email address.');
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message)
    return reply(false, 400, 'Your message is too long.');

  const key = import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  const to = import.meta.env.CONTACT_TO ?? process.env.CONTACT_TO;
  const from = import.meta.env.CONTACT_FROM ?? process.env.CONTACT_FROM;
  if (!key || !to || !from) {
    console.error('contact: RESEND_API_KEY, CONTACT_TO or CONTACT_FROM is not set');
    return reply(false, 500, 'The contact form is not configured yet. Please email me instead.');
  }

  const subject = `New enquiry from ${name.replace(/[\r\n]+/g, ' ')}`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((s: string) => s.trim()),
      reply_to: email,
      subject,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escape(name)}<br><strong>Email:</strong> ${escape(email)}</p><p style="white-space:pre-wrap">${escape(message)}</p>`,
    }),
  }).catch((err) => {
    console.error('contact: Resend request failed', err);
    return null;
  });

  if (!res || !res.ok) {
    if (res) console.error('contact: Resend responded', res.status, await res.text().catch(() => ''));
    return reply(false, 502, 'Sorry, your message could not be sent. Please email me instead.');
  }
  return reply(true, 200);
};

export const ALL: APIRoute = () =>
  new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
