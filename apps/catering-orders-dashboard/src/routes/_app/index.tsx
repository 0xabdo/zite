import { createFileRoute } from '@tanstack/react-router';
import { Skeleton } from '@project/components/ui/skeleton';
import { Overview } from '../../components/Overview';
import { PageHeader } from '../../components/PageHeader';
import { overviewQuery } from '../../lib/queries';

export const Route = createFileRoute('/_app/')({
  head: () => ({ meta: [{ title: 'Overview — Delixius Catering' }] }),
  loader: ({ context }) => context.queryClient.query(overviewQuery),
  pendingComponent: () => <div className="space-y-4 p-6"><Skeleton className="h-10 w-64" /><Skeleton className="h-72" /></div>,
  component: () => (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <PageHeader title="Overview" subtitle="How your catering orders are doing" />
      <Overview />
    </div>
  ),
});
