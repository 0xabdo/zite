import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { cn } from '@project/components/lib/utils';
import { STATUSES, updateOrderStatus } from '../lib/orders.functions';
import { statusClass } from '../lib/queries';

export function StatusBadge({ status }: { status: string }) {
  return <span className={cn('inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold', statusClass[status])}>{status === 'Partial' ? 'Unfinished' : status}</span>;
}

export function StatusSelect({ id, status }: { id: string; status: string }) {
  const qc = useQueryClient();
  const m = useMutation({
    mutationFn: (s: (typeof STATUSES)[number]) => updateOrderStatus({ data: { id, status: s } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cateringOrders'] }),
    onError: e => toast.error(e.message),
  });
  const value = m.isPending ? m.variables : status;
  return (
    <Select value={value} onValueChange={v => m.mutate(v as (typeof STATUSES)[number])}>
      <SelectTrigger className="h-8 w-[140px]" onClick={e => e.stopPropagation()}><SelectValue /></SelectTrigger>
      <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s === 'Partial' ? 'Unfinished' : s}</SelectItem>)}</SelectContent>
    </Select>
  );
}
