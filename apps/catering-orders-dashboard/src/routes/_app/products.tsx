import { useMemo, useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { Plus, Search } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Skeleton } from '@project/components/ui/skeleton';
import { cn } from '@project/components/lib/utils';
import { PageHeader } from '../../components/PageHeader';
import { ProductCard } from '../../components/ProductCard';
import { ProductDialog } from '../../components/ProductDialog';
import { CATEGORIES, listProducts, type Product } from '../../lib/products.functions';

const productsQuery = queryOptions({ queryKey: ['products', 'list'], queryFn: () => listProducts() });

export const Route = createFileRoute('/_app/products')({
  head: () => ({ meta: [{ title: 'Products — Delixius Catering' }] }),
  loader: ({ context }) => context.queryClient.query(productsQuery),
  pendingComponent: () => <div className="grid gap-4 p-6 sm:grid-cols-3"><Skeleton className="h-64" /><Skeleton className="h-64" /><Skeleton className="h-64" /></div>,
  component: Products,
});

function Products() {
  const { data } = useSuspenseQuery(productsQuery);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [editing, setEditing] = useState<{ product: Product | null; key: number } | null>(null);
  const shown = useMemo(() => data.filter(p =>
    (cat === 'All' || p.category === cat) && (!q.trim() || `${p.name} ${p.description}`.toLowerCase().includes(q.trim().toLowerCase()))), [data, q, cat]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <PageHeader title="Products" subtitle="Your catering menu — dishes, cakes and drinks" />
        <Button onClick={() => setEditing({ product: null, key: Date.now() })}><Plus className="mr-2 h-4 w-4" />Add product</Button>
      </div>
      <div className="space-y-3">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search products…" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', ...CATEGORIES].map(c => (
            <button key={c} onClick={() => setCat(c)} className={cn('rounded-full border px-3 py-1 text-sm font-medium transition-colors', cat === c ? 'border-primary bg-accent text-primary' : 'bg-card hover:border-primary/50')}>{c}</button>
          ))}
        </div>
      </div>
      {shown.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">{data.length === 0 ? 'No products yet — add your first one.' : 'No products match.'}</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(p => <ProductCard key={p.id} p={p} onEdit={() => setEditing({ product: p, key: Date.now() })} />)}
        </div>
      )}
      {editing && <ProductDialog key={editing.key} product={editing.product} open onOpenChange={o => !o && setEditing(null)} />}
    </div>
  );
}
