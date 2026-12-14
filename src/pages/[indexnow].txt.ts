/**
 * IndexNow key file (https://www.indexnow.org): /<key>.txt containing the key. Built only when
 * INDEXNOW_KEY is set (see src/data/seo.ts); submit URLs with `npm run indexnow` after a deploy.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { verification } from '@data/seo';

export const getStaticPaths = (() =>
  /^[a-zA-Z0-9-]{8,128}$/.test(verification.indexNowKey) ? [{ params: { indexnow: verification.indexNowKey } }] : []) satisfies GetStaticPaths;

export const GET: APIRoute = () => new Response(verification.indexNowKey, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
