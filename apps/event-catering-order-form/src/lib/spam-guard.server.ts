import { getRequestHeader } from '@tanstack/react-start/server';
import { zite } from 'zitejs/db';
import { ZiteError } from 'zitejs/start';

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;

export function clientIp(): string {
  const ip =
    getRequestHeader('cf-connecting-ip') ||
    getRequestHeader('x-real-ip') ||
    getRequestHeader('x-forwarded-for')?.split(',')[0];
  return (ip ?? 'unknown').trim().slice(0, 64);
}

type Row = { submissionId?: string; status?: string; submittedAt?: string };

async function recent(filters: Record<string, string>, submissionId: string, windowMs: number, submittedOnly: boolean) {
  const { records } = await zite.cateringOrders.findAll({ filters, limit: 100, sort: [{ field: 'submittedAt', direction: 'desc' }] } as never);
  const since = Date.now() - windowMs;
  return (records as Row[]).filter(
    r =>
      r.submissionId !== submissionId &&
      (!submittedOnly || (r.status && r.status !== 'Partial')) &&
      r.submittedAt && new Date(r.submittedAt).getTime() > since,
  ).length;
}

const blocked = () =>
  new ZiteError(
    'RATE_LIMITED',
    "We've already received several orders from you recently. Please contact us directly if you need to place another one.",
  );

/** Throws when this IP / customer has sent too many orders recently. */
export async function guardAgainstSpam(opts: {
  ip: string;
  submissionId: string;
  final: boolean;
  email?: string;
  phone?: string;
}) {
  const { ip, submissionId, final } = opts;
  const checks: Promise<boolean>[] = [];
  if (ip !== 'unknown') {
    // Drafts + orders started from one IP within an hour
    checks.push(recent({ clientIp: ip }, submissionId, HOUR, false).then(n => n >= 15));
    if (final) checks.push(recent({ clientIp: ip }, submissionId, DAY, true).then(n => n >= 3));
  }
  if (final) {
    const email = opts.email?.trim().toLowerCase();
    const phone = opts.phone?.trim();
    if (email) checks.push(recent({ email }, submissionId, DAY, true).then(n => n >= 2));
    if (phone) checks.push(recent({ phone }, submissionId, DAY, true).then(n => n >= 2));
  }
  if ((await Promise.all(checks)).some(Boolean)) throw blocked();
}
