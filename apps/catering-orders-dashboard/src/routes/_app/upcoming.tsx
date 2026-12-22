import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { MapPin, Users } from 'lucide-react';
import { Skeleton } from '@project/components/ui/skeleton';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/Status';
import { formatDate, ordersQuery } from '../../lib/queries';

export const Route = createFileRoute('/_app/upcoming')({
  head: () => ({ meta: [{ title: 'Upcoming events — Delixius Catering' }] }),
  loader: ({ context }) => context.queryClient.query(ordersQuery),
  pendingComponent: () => <div className="p-6"><Skeleton className="h-96" /></div>,
  component: Upcoming,
});

function Upcoming() {
  const { data } = useSuspenseQuery(ordersQuery);
  const today = new Date().toISOString().slice(0, 10);
  const events = data
    .filter(o => o.eventDate && o.eventDate >= today && !['Partial', 'Cancelled', 'Completed'].includes(o.status))
    .sort((a, b) => (a.eventDate! < b.eventDate! ? -1 : 1));
  const groups = new Map<string, typeof events>();
  for (const e of events) {
    const month = new Date(`${e.eventDate}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    groups.set(month, [...(groups.get(month) ?? []), e]);
  }
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6">
      <PageHeader title="Upcoming events" subtitle="Open orders with an event date ahead, soonest first" />
      {events.length === 0 && <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">No upcoming events.</div>}
      {[...groups].map(([month, list]) => (
        <section key={month} className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{month}</h2>
          {list.map(o => (
            <Link key={o.id} to="/orders/$id" params={{ id: o.id }} className="flex flex-wrap items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-colors hover:border-primary/50">
              <div className="w-14 shrink-0 rounded-lg bg-accent py-1.5 text-center">
                <div className="font-serif text-xl font-bold text-primary">{o.eventDate!.slice(8, 10)}</div>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{o.eventType || 'Event'} · {o.fullName}</p>
                <p className="flex flex-wrap gap-x-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" />{o.guestCount ?? '—'} guests</span>
                  <span className="inline-flex min-w-0 items-center gap-1"><MapPin className="h-3.5 w-3.5" /><span className="truncate">{o.venue || '—'}</span></span>
                </p>
              </div>
              <div className="text-right text-xs text-muted-foreground"><StatusBadge status={o.status} /><div className="mt-1">{formatDate(o.eventDate)}</div></div>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}
