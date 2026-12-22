import { integrations } from 'zitejs/integrations';

type Order = {
  orderNumber: number | null; fullName?: string; email?: string; phone?: string; eventType?: string;
  eventDate?: string; guestCount?: number; venue?: string; serviceStyle?: string; menuItems?: string[];
  dietaryNeeds?: string[]; budget?: string; notes?: string;
};

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const b64 = (s: string) => {
  const bytes = new TextEncoder().encode(s);
  let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin);
};

function buildHtml(o: Order) {
  const rows: [string, unknown][] = [
    ['Event type', o.eventType], ['Event date', o.eventDate], ['Number of guests', o.guestCount], ['Venue', o.venue],
    ['Service style', o.serviceStyle], ['Menu', o.menuItems?.join(', ')], ['Dietary needs', o.dietaryNeeds?.join(', ')],
    ['Budget per guest', o.budget], ['Phone', o.phone], ['Notes', o.notes],
  ];
  const table = rows.filter(([, v]) => v !== undefined && v !== '' && v !== null)
    .map(([k, v]) => `<tr><td style="padding:8px 12px;color:#6b5d55;border-bottom:1px solid #eee">${k}</td><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">${esc(v)}</td></tr>`).join('');
  return `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#2b211c">
<h2 style="color:#ab4a28">Thank you, ${esc(o.fullName?.split(' ')[0])}!</h2>
<p>We've received your catering order. Your order number is <strong>#${o.orderNumber ?? ''}</strong>.</p>
<table style="border-collapse:collapse;width:100%;font-size:14px">${table}</table>
<p>A member of the Delixius Catering team will contact you within 1 business day to go over the menu, confirm the details and send you a quote.</p>
<p>— The Delixius Catering team</p></div>`;
}

export async function sendConfirmationEmail(o: Order) {
  if (!o.email) return;
  const { accessToken } = await integrations.get('gmail');
  const subject = `Your Delixius Catering order #${o.orderNumber ?? ''}`;
  const mime = [
    `To: ${o.email}`,
    `Subject: =?UTF-8?B?${b64(subject)}?=`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    b64(buildHtml(o)),
  ].join('\r\n');
  const raw = b64(mime).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ raw }),
  });
  if (!res.ok) throw new Error(`Gmail send failed: ${res.status} ${await res.text()}`);
}
