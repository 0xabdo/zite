import { createFileRoute } from '@tanstack/react-router';
import { Suspense } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { Skeleton } from '@project/components/ui/skeleton';
import { Overview } from '../components/Overview';
import { OrdersTable } from '../components/OrdersTable';
import { ordersQuery, overviewQuery } from '../lib/queries';

export const Route = createFileRoute('/')({
  ssr: 'data-only',
  head: () => ({ meta: [{ title: 'Catering Orders — Weby' }] }),
  loader: ({ context }) => Promise.all([context.queryClient.query(ordersQuery), context.queryClient.query(overviewQuery)]),
  pendingComponent: () => <div className="mx-auto max-w-6xl space-y-4 p-6"><Skeleton className="h-10 w-64" /><Skeleton className="h-28" /><Skeleton className="h-96" /></div>,
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground"><UtensilsCrossed className="h-4 w-4" /></div>
          <div><h1 className="font-serif text-xl font-bold">Weby Catering Orders</h1><p className="text-xs text-muted-foreground">Review and follow up on event orders</p></div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <Suspense fallback={<Skeleton className="h-72" />}><Overview /></Suspense>
        <OrdersTable />
      </main>
    </div>
  );
}
