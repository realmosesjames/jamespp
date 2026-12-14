/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Resend API key for /api/contact. Set in Vercel project settings, never committed. */
  readonly RESEND_API_KEY?: string;
  /** Inbox that receives contact-form messages. */
  readonly CONTACT_TO?: string;
  /** Verified Resend sender, e.g. "Portfolio <hello@yourdomain.com>". */
  readonly CONTACT_FROM?: string;
}
