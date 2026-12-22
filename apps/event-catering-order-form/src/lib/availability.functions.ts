import { publicFn } from 'zitejs/start';
import { bookedDates } from './availability.server';

export const listBookedDates = publicFn({ method: 'GET', description: 'Event dates already booked, so the form can lock them' })
  .handler(async () => bookedDates());
