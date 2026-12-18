import { useSuspenseQuery } from '@tanstack/react-query';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { overviewQuery } from '../lib/queries';

function Stat({ label, value, hint }: { label: string; value: number | string; hint?: string }) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 font-serif text-3xl font-bold">{value}</p>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function ChartCard({ title, data, x }: { title: string; data: { count: number }[]; x: string }) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
      <p className="mb-3 text-sm font-semibold">{title}</p>
      {data.length === 0 ? <p className="py-10 text-center text-sm text-muted-foreground">No orders yet</p> : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey={x} tickLine={false} axisLine={false} fontSize={12} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} width={28} />
            <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} />
            <Bar dataKey="count" name="Orders" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export function Overview() {
  const { data } = useSuspenseQuery(overviewQuery);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat label="Orders" value={data.submitted} />
        <Stat label="New" value={data.newCount} hint="Waiting for contact" />
        <Stat label="Upcoming" value={data.upcoming} hint="Open, event ahead" />
        <Stat label="Confirmed guests" value={data.confirmedGuests.toLocaleString('en-US')} />
        <Stat label="Unfinished" value={data.partial} hint="Started, not sent" />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <ChartCard title="Orders by event type" data={data.byType} x="type" />
        <ChartCard title="Orders per month" data={data.byMonth} x="month" />
      </div>
    </div>
  );
}
