import { zite } from 'zitejs/db';

/** Dates already taken by a sent (non-cancelled) order, as yyyy-MM-dd. Only dates — no customer details. */
export async function bookedDates(excludeSubmissionId?: string): Promise<string[]> {
  const { rows } = await zite.sql({
    query: `SELECT DISTINCT to_char("eventDate", 'YYYY-MM-DD') AS "d" FROM "CateringOrders"
      WHERE "eventDate" >= CURRENT_DATE - 1 AND "status" IS NOT NULL AND "status" NOT IN ('Partial', 'Cancelled')
      AND "submissionId" IS DISTINCT FROM $1`,
    params: [excludeSubmissionId ?? ''],
  });
  return rows.map(r => String(r.d));
}

