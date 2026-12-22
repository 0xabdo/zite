import { z } from 'zod';
import { publicFn } from 'zitejs/start';
import { zite } from 'zitejs/db';
import { sendConfirmationEmail } from './confirmation-email.server';
import { bookedDates } from './availability.server';
import { ZiteError } from 'zitejs/start';
import { clientIp, guardAgainstSpam } from './spam-guard.server';

const orderSchema = z.object({
  submissionId: z.string().min(8).max(64),
  final: z.boolean(),
  lastStep: z.number().int().min(1).max(3),
  website: z.string().optional(), // honeypot
  source: z.string().max(200).optional(),
  fullName: z.string().max(200).optional(),
  email: z.string().max(200).optional(),
  phone: z.string().max(40).optional(),
  eventType: z.string().max(50).optional(),
  eventDate: z.string().max(20).optional(),
  guestCount: z.number().int().min(1).max(100000).optional(),
  venue: z.string().max(300).optional(),
  serviceStyle: z.string().max(50).optional(),
  menuItems: z.array(z.string().max(50)).max(20).optional(),
  dietaryNeeds: z.array(z.string().max(50)).max(20).optional(),
  budget: z.string().max(50).optional(),
  notes: z.string().max(4000).optional(),
});

const finalSchema = z.object({
  fullName: z.string().min(1),
  email: z.email(),
  phone: z.string().min(5),
  eventType: z.string().min(1),
  eventDate: z.string().min(1),
  guestCount: z.number().int().min(1),
  venue: z.string().min(1),
  serviceStyle: z.string().min(1),
  menuItems: z.array(z.string()).min(1),
});

export const saveCateringOrder = publicFn({
  method: 'POST',
  description: 'Saves a catering order as the customer fills it in, and submits it',
})
  .validator(orderSchema)
  .handler(async ({ data }) => {
    const { website, final, ...fields } = data;
    if (website) return { orderNumber: null };
    if (final && !finalSchema.safeParse(fields).success) {
      throw new Error('Some required answers are missing.');
    }
    const existing = await zite.cateringOrders.findOne({ filters: { submissionId: data.submissionId } });
    if (existing && existing.status && existing.status !== 'Partial') {
      return { orderNumber: existing.orderNumber ?? null };
    }
    if (fields.eventDate && (await bookedDates(data.submissionId)).includes(fields.eventDate)) {
      throw new ZiteError('CONFLICT', 'Sorry, that date was just booked. Please go back and pick another date.');
    }
    const ip = clientIp();
    if (fields.email) fields.email = fields.email.trim().toLowerCase();
    await guardAgainstSpam({ ip, submissionId: data.submissionId, final, email: fields.email, phone: fields.phone });
    const { records } = await zite.cateringOrders.bulkCreate({
      records: [{ ...fields, clientIp: ip, status: final ? 'New' : 'Partial' }],
      matchOn: ['submissionId'],
    });
    const orderNumber = records[0]?.orderNumber ?? null;
    if (final) {
      try {
        await sendConfirmationEmail({ ...fields, orderNumber });
      } catch (err) {
        console.error('Confirmation email failed', err);
      }
    }
    return { orderNumber };
  });
