import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import { useUpload } from 'zitejs/upload';
import { Button } from '@project/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { Input } from '@project/components/ui/input';
import { Label } from '@project/components/ui/label';
import { Switch } from '@project/components/ui/switch';
import { Textarea } from '@project/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { CATEGORIES, UNITS, createProduct, updateProduct, type Product } from '../lib/products.functions';

const blank = { name: '', category: '', description: '', price: '', priceUnit: 'Per person', imageUrl: null as string | null, available: true };

export function ProductDialog({ product, open, onOpenChange }: { product: Product | null; open: boolean; onOpenChange: (o: boolean) => void }) {
  const qc = useQueryClient();
  const { upload, isUploading } = useUpload();
  const [f, setF] = useState(() => (product ? { ...product, price: product.price?.toString() ?? '' } : blank));
  const [error, setError] = useState('');
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF(p => ({ ...p, [k]: v }));

  const save = useMutation({
    mutationFn: () => {
      const data = { name: f.name.trim(), category: f.category, description: f.description, price: f.price === '' ? null : Number(f.price), priceUnit: f.priceUnit, imageUrl: f.imageUrl, available: f.available };
      return product ? updateProduct({ data: { ...data, id: product.id } }) : createProduct({ data });
    },
    onSuccess: async () => { await qc.invalidateQueries({ queryKey: ['products'] }); toast.success(product ? 'Product updated' : 'Product added'); onOpenChange(false); },
    onError: e => toast.error(e.message),
  });

  const submit = () => {
    if (!f.name.trim()) return setError('Enter a product name');
    if (f.price !== '' && (isNaN(Number(f.price)) || Number(f.price) < 0)) return setError('Enter a price like 250');
    setError('');
    save.mutate();
  };

  const onFile = async (file?: File) => {
    if (!file) return;
    try { set('imageUrl', (await upload(file)).url); } catch { toast.error('Image upload failed'); }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader><DialogTitle>{product ? 'Edit product' : 'Add product'}</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            {f.imageUrl ? (
              <div className="relative"><img src={f.imageUrl} alt="" className="h-20 w-20 rounded-lg object-cover" />
                <button type="button" aria-label="Remove image" onClick={() => set('imageUrl', null)} className="absolute -right-2 -top-2 rounded-full bg-foreground p-0.5 text-background"><X className="h-3 w-3" /></button></div>
            ) : (
              <label className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-lg border border-dashed text-muted-foreground hover:border-primary">
                {isUploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
                <input type="file" accept="image/*" className="hidden" disabled={isUploading} onChange={e => onFile(e.target.files?.[0])} />
              </label>
            )}
            <p className="text-xs text-muted-foreground">Photo (optional). JPG or PNG.</p>
          </div>
          <div className="space-y-1.5"><Label htmlFor="pname">Name</Label>
            <Input id="pname" value={f.name} onChange={e => set('name', e.target.value)} placeholder="Mixed grill platter" aria-invalid={!!error && !f.name.trim()} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Category</Label>
              <Select value={f.category || undefined} onValueChange={v => set('category', v)}>
                <SelectTrigger><SelectValue placeholder="Choose" /></SelectTrigger>
                <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select></div>
            <div className="space-y-1.5"><Label>Price unit</Label>
              <Select value={f.priceUnit || undefined} onValueChange={v => set('priceUnit', v)}>
                <SelectTrigger><SelectValue placeholder="Choose" /></SelectTrigger>
                <SelectContent>{UNITS.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
              </Select></div>
          </div>
          <div className="space-y-1.5"><Label htmlFor="pprice">Price (EGP)</Label>
            <Input id="pprice" type="number" inputMode="decimal" min={0} value={f.price} onChange={e => set('price', e.target.value)} placeholder="250" /></div>
          <div className="space-y-1.5"><Label htmlFor="pdesc">Description</Label>
            <Textarea id="pdesc" rows={3} value={f.description} onChange={e => set('description', e.target.value)} placeholder="Kofta, shish tawook and lamb chops with rice" /></div>
          <div className="flex items-center justify-between rounded-lg border p-3"><Label htmlFor="pavail">Available on the menu</Label>
            <Switch id="pavail" checked={f.available} onCheckedChange={v => set('available', v)} /></div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={submit} disabled={save.isPending || isUploading}>{save.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{product ? 'Save changes' : 'Add product'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
