import { queryOptions } from '@tanstack/react-query';
import { getOrder, getOverview, listOrders } from './orders.functions';

export const ordersQuery = queryOptions({ queryKey: ['cateringOrders', 'list'], queryFn: () => listOrders() });
export const overviewQuery = queryOptions({ queryKey: ['cateringOrders', 'overview'], queryFn: () => getOverview() });
export const orderQuery = (id: string) =>
  queryOptions({ queryKey: ['cateringOrders', 'detail', id], queryFn: () => getOrder({ data: { id } }) });

export const statusClass: Record<string, string> = {
  New: 'bg-primary/10 text-primary border-primary/20',
  Contacted: 'bg-amber-100 text-amber-800 border-amber-200',
  Confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Completed: 'bg-muted text-muted-foreground border-border',
  Cancelled: 'bg-destructive/10 text-destructive border-destructive/20',
  Partial: 'bg-secondary text-muted-foreground border-dashed border-border',
};

export const formatDate = (d: string | null) =>
  d ? new Date(d.length === 10 ? `${d}T00:00:00Z` : d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '—';
