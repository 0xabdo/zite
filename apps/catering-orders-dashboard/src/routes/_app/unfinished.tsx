import { createFileRoute } from '@tanstack/react-router';
import { Skeleton } from '@project/components/ui/skeleton';
import { OrdersTable } from '../../components/OrdersTable';
import { PageHeader } from '../../components/PageHeader';
import { ordersQuery } from '../../lib/queries';

export const Route = createFileRoute('/_app/unfinished')({
  head: () => ({ meta: [{ title: 'Unfinished orders — Delixius Catering' }] }),
  loader: ({ context }) => context.queryClient.query(ordersQuery),
  pendingComponent: () => <div className="p-6"><Skeleton className="h-96" /></div>,
  component: () => (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <PageHeader title="Unfinished orders" subtitle="Customers who started the form but didn't send it — worth a follow-up" />
      <OrdersTable initialStatus="Partial" />
    </div>
  ),
});
