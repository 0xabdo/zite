import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ImageOff, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@project/components/ui/button';
import { Switch } from '@project/components/ui/switch';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@project/components/ui/alert-dialog';
import { cn } from '@project/components/lib/utils';
import { deleteProduct, setProductAvailable, type Product } from '../lib/products.functions';

export function ProductCard({ p, onEdit }: { p: Product; onEdit: () => void }) {
  const qc = useQueryClient();
  const refresh = () => qc.invalidateQueries({ queryKey: ['products'] });
  const toggle = useMutation({ mutationFn: (v: boolean) => setProductAvailable({ data: { id: p.id, available: v } }), onSuccess: refresh, onError: e => toast.error(e.message) });
  const del = useMutation({ mutationFn: () => deleteProduct({ data: { id: p.id } }), onSuccess: () => { toast.success('Product deleted'); return refresh(); }, onError: e => toast.error(e.message) });
  const available = toggle.isPending ? toggle.variables : p.available;

  return (
    <div className={cn('flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm', !available && 'opacity-60')}>
      {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="aspect-[4/3] w-full object-cover" />
        : <div className="flex aspect-[4/3] items-center justify-center bg-muted text-muted-foreground"><ImageOff className="h-6 w-6" /></div>}
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">{p.category || 'Uncategorized'}</p>
        <p className="font-semibold">{p.name}</p>
        {p.description && <p className="line-clamp-2 text-sm text-muted-foreground">{p.description}</p>}
        <p className="mt-auto pt-2 font-serif text-lg font-bold">
          {p.price != null ? `${p.price.toLocaleString('en-US')} EGP` : '—'}
          {p.priceUnit && <span className="ml-1 font-sans text-xs font-normal text-muted-foreground">{p.priceUnit.toLowerCase()}</span>}
        </p>
      </div>
      <div className="flex items-center justify-between border-t px-4 py-2">
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <Switch checked={available} onCheckedChange={v => toggle.mutate(v)} aria-label="Available" />{available ? 'Available' : 'Hidden'}
        </label>
        <div className="flex">
          <Button variant="ghost" size="icon" aria-label="Edit" onClick={onEdit}><Pencil className="h-4 w-4" /></Button>
          <AlertDialog>
            <AlertDialogTrigger asChild><Button variant="ghost" size="icon" aria-label="Delete"><Trash2 className="h-4 w-4" /></Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Delete {p.name}?</AlertDialogTitle><AlertDialogDescription>This removes the product permanently.</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => del.mutate()}>Delete</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}
