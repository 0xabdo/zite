import { useMemo, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowUpDown, Download, Search } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@project/components/ui/table';
import { STATUSES, type OrderRow } from '../lib/orders.functions';
import { formatDate, ordersQuery } from '../lib/queries';
import { StatusBadge, StatusSelect } from './Status';

const PAGE = 15;
type SortKey = 'submittedAt' | 'eventDate' | 'guestCount';

function exportCsv(rows: OrderRow[]) {
  const cols: (keyof OrderRow)[] = ['orderNumber', 'status', 'fullName', 'email', 'phone', 'eventType', 'eventDate', 'guestCount', 'venue', 'serviceStyle', 'menuItems', 'dietaryNeeds', 'budget', 'notes', 'submittedAt'];
  const esc = (v: unknown) => `"${String(Array.isArray(v) ? v.join('; ') : v ?? '').replace(/"/g, '""')}"`;
  const csv = [cols.join(','), ...rows.map(r => cols.map(c => esc(r[c])).join(','))].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'catering-orders.csv';
  a.click();
}

export function OrdersTable({ initialStatus = "Submitted" }: { initialStatus?: string }) {
  const { data } = useSuspenseQuery(ordersQuery);
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState(initialStatus);
  const [sort, setSort] = useState<{ key: SortKey; desc: boolean }>({ key: 'submittedAt', desc: true });
  const [page, setPage] = useState(0);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return data
      .filter(r => (status === 'All' ? true : status === 'Submitted' ? r.status !== 'Partial' : r.status === status))
      .filter(r => !s || [r.fullName, r.email, r.phone, r.venue, r.eventType, String(r.orderNumber)].some(v => v.toLowerCase().includes(s)))
      .sort((a, b) => {
        const av = a[sort.key] ?? '', bv = b[sort.key] ?? '';
        return (av < bv ? -1 : av > bv ? 1 : 0) * (sort.desc ? -1 : 1);
      });
  }, [data, q, status, sort]);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const shown = rows.slice(page * PAGE, page * PAGE + PAGE);
  const sortBy = (key: SortKey) => setSort(p => ({ key, desc: p.key === key ? !p.desc : true }));
  const SortHead = ({ k, children }: { k: SortKey; children: string }) => (
    <TableHead><button className="inline-flex items-center gap-1 font-semibold" onClick={() => sortBy(k)}>{children}<ArrowUpDown className="h-3 w-3" /></button></TableHead>
  );

  return (
    <div className="rounded-xl border bg-card shadow-sm">
      <div className="flex flex-wrap items-center gap-2 border-b p-3">
        <div className="relative min-w-0 flex-1 basis-56">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search name, email, phone, venue…" value={q} onChange={e => { setQ(e.target.value); setPage(0); }} />
        </div>
        <Select value={status} onValueChange={v => { setStatus(v); setPage(0); }}>
          <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Submitted">All submitted</SelectItem>
            {STATUSES.map(s => <SelectItem key={s} value={s}>{s === 'Partial' ? 'Unfinished' : s}</SelectItem>)}
            <SelectItem value="All">Everything</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={() => exportCsv(rows)}><Download className="mr-2 h-4 w-4" />Export CSV</Button>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader><TableRow>
            <TableHead>#</TableHead><TableHead>Customer</TableHead><TableHead>Event</TableHead>
            <SortHead k="eventDate">Event date</SortHead><SortHead k="guestCount">Guests</SortHead>
            <SortHead k="submittedAt">Received</SortHead><TableHead>Status</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {shown.length === 0 && <TableRow><TableCell colSpan={7} className="py-12 text-center text-muted-foreground">No orders match.</TableCell></TableRow>}
            {shown.map(r => (
              <TableRow key={r.id} className="cursor-pointer" onClick={() => navigate({ to: '/orders/$id', params: { id: r.id } })}>
                <TableCell className="font-mono text-xs text-muted-foreground">{r.orderNumber}</TableCell>
                <TableCell><div className="font-medium">{r.fullName || '—'}</div><div className="text-xs text-muted-foreground">{r.email}</div></TableCell>
                <TableCell>{r.eventType || '—'}</TableCell>
                <TableCell className="whitespace-nowrap">{formatDate(r.eventDate)}</TableCell>
                <TableCell>{r.guestCount ?? '—'}</TableCell>
                <TableCell className="whitespace-nowrap">{formatDate(r.submittedAt)}</TableCell>
                <TableCell onClick={e => e.stopPropagation()}>{r.status === 'Partial' ? <StatusBadge status={r.status} /> : <StatusSelect id={r.id} status={r.status} />}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between border-t p-3 text-sm text-muted-foreground">
        <span>{rows.length} order{rows.length === 1 ? '' : 's'}</span>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
          <span>{page + 1} / {pages}</span>
          <Button size="sm" variant="outline" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
      </div>
    </div>
  );
}
