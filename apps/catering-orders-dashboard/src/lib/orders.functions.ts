import { z } from 'zod';
import { signedInFn, ZiteError } from 'zitejs/start';
import { zite } from 'zitejs/db';

export const STATUSES = ['New', 'Contacted', 'Confirmed', 'Completed', 'Cancelled', 'Partial'] as const;

export type OrderRow = {
  id: string; orderNumber: number | null; fullName: string; email: string; phone: string;
  eventType: string; eventDate: string | null; guestCount: number | null; venue: string;
  serviceStyle: string; menuItems: string[]; dietaryNeeds: string[]; budget: string; notes: string;
  status: string; lastStep: number | null; source: string; submittedAt: string | null;
};

const toRow = (r: Record<string, unknown>): OrderRow => ({
  id: String(r.id),
  orderNumber: r.orderNumber != null ? Number(r.orderNumber) : null,
  fullName: String(r.fullName ?? ''), email: String(r.email ?? ''), phone: String(r.phone ?? ''),
  eventType: String(r.eventType ?? ''), eventDate: r.eventDate ? String(r.eventDate).slice(0, 10) : null,
  guestCount: r.guestCount != null ? Number(r.guestCount) : null, venue: String(r.venue ?? ''),
  serviceStyle: String(r.serviceStyle ?? ''),
  menuItems: (r.menuItems as string[]) ?? [], dietaryNeeds: (r.dietaryNeeds as string[]) ?? [],
  budget: String(r.budget ?? ''), notes: String(r.notes ?? ''), status: String(r.status ?? 'New'),
  lastStep: r.lastStep != null ? Number(r.lastStep) : null, source: String(r.source ?? ''),
  submittedAt: r.submittedAt ? String(r.submittedAt) : null,
});

export const listOrders = signedInFn({ method: 'GET', description: 'Lists catering orders, newest first' })
  .handler(async () => {
    const { records } = await zite.cateringOrders.findAll({ sort: [{ field: 'submittedAt', direction: 'desc' }], limit: 2000 });
    return records.map(r => toRow(r as Record<string, unknown>));
  });

export const getOrder = signedInFn({ method: 'GET', description: 'Gets one catering order' })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    const r = await zite.cateringOrders.findOne({ id: data.id });
    return r ? toRow(r as Record<string, unknown>) : null;
  });

export const updateOrderStatus = signedInFn({ method: 'POST', description: "Changes a catering order's status" })
  .validator(z.object({ id: z.string(), status: z.enum(STATUSES) }))
  .handler(async ({ data }) => {
    const r = await zite.cateringOrders.findOne({ id: data.id });
    if (!r) throw new ZiteError('NOT_FOUND', 'Order not found');
    await zite.cateringOrders.update({ id: data.id, record: { status: data.status } });
  });

export const deleteOrder = signedInFn({ method: 'POST', description: 'Deletes a catering order' })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    await zite.cateringOrders.delete({ id: data.id });
  });

export const getOverview = signedInFn({ method: 'GET', description: 'Order counts and breakdowns for the overview' })
  .handler(async () => {
    const [totals, byType, byMonth] = await Promise.all([
      zite.sql({ query: `SELECT
          COUNT(*) FILTER (WHERE "status" IS DISTINCT FROM 'Partial') AS "submitted",
          COUNT(*) FILTER (WHERE "status" = 'New') AS "newCount",
          COUNT(*) FILTER (WHERE "status" = 'Partial') AS "partial",
          COUNT(*) FILTER (WHERE "status" IS DISTINCT FROM 'Partial' AND "status" NOT IN ('Cancelled','Completed') AND "eventDate" >= CURRENT_DATE) AS "upcoming",
          COALESCE(SUM("guestCount") FILTER (WHERE "status" IN ('Confirmed')), 0) AS "confirmedGuests"
        FROM "CateringOrders"` }),
      zite.sql({ query: `SELECT COALESCE("eventType",'Other') AS "type", COUNT(*) AS "count" FROM "CateringOrders"
        WHERE "status" IS DISTINCT FROM 'Partial' GROUP BY 1 ORDER BY 2 DESC` }),
      zite.sql({ query: `SELECT to_char(created_at, 'YYYY-MM') AS "month", COUNT(*) AS "count" FROM "CateringOrders"
        WHERE "status" IS DISTINCT FROM 'Partial' AND created_at >= now() - interval '6 months' GROUP BY 1 ORDER BY 1` }),
    ]);
    const t = totals.rows[0] ?? {};
    return {
      submitted: Number(t.submitted ?? 0), newCount: Number(t.newCount ?? 0), partial: Number(t.partial ?? 0),
      upcoming: Number(t.upcoming ?? 0), confirmedGuests: Number(t.confirmedGuests ?? 0),
      byType: byType.rows.map(r => ({ type: String(r.type), count: Number(r.count) })),
      byMonth: byMonth.rows.map(r => ({ month: String(r.month), count: Number(r.count) })),
    };
  });
