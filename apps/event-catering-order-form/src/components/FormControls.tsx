import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { Label } from '@project/components/ui/label';
import { cn } from '@project/components/lib/utils';

export function Field({ id, label, optional, error, children }: {
  id: string; label: string; optional?: boolean; error?: string; children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
        {optional && <span className="ml-1.5 font-normal text-muted-foreground">(optional)</span>}
      </Label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function ChoiceGroup({ id, legend, caption, options, value, onChange, multiple, variant, error, optional }: {
  id: string; legend: string; caption?: string; options: string[]; value: string | string[];
  onChange: (v: string | string[]) => void; multiple?: boolean; variant: 'cards' | 'pills' | 'list';
  error?: string; optional?: boolean;
}) {
  const selected = (o: string) => (Array.isArray(value) ? value.includes(o) : value === o);
  const toggle = (o: string) => {
    if (!multiple) return onChange(o);
    const arr = value as string[];
    onChange(arr.includes(o) ? arr.filter(x => x !== o) : [...arr, o]);
  };
  return (
    <fieldset id={id} tabIndex={-1} aria-describedby={error ? `${id}-error` : undefined} className="space-y-2 outline-none">
      <legend className="text-sm font-semibold">
        {legend}
        {optional && <span className="ml-1.5 font-normal text-muted-foreground">(optional)</span>}
      </legend>
      {caption && <p className="text-sm text-muted-foreground">{caption}</p>}
      <div className={cn('pt-1', variant === 'cards' && 'grid grid-cols-2 gap-2 sm:grid-cols-3', variant === 'pills' && 'flex flex-wrap gap-2', variant === 'list' && 'grid gap-2')}>
        {options.map(o => (
          <button
            key={o}
            type="button"
            role={multiple ? 'checkbox' : 'radio'}
            aria-checked={selected(o)}
            onClick={() => toggle(o)}
            className={cn(
              'flex items-center gap-2 border text-left text-sm font-medium transition-all',
              variant === 'pills' ? 'rounded-full px-4 py-2' : 'rounded-lg px-4 py-3',
              selected(o) ? 'border-primary bg-accent text-primary shadow-sm' : 'border-input bg-card hover:border-primary/50',
            )}
          >
            {(variant === 'list' || multiple) && (
              <span className={cn('flex h-4 w-4 shrink-0 items-center justify-center border', multiple ? 'rounded' : 'rounded-full', selected(o) ? 'border-primary bg-primary text-primary-foreground' : 'border-input')}>
                {selected(o) && <Check className="h-3 w-3" />}
              </span>
            )}
            <span className="min-w-0">{o}</span>
          </button>
        ))}
      </div>
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-destructive">{error}</p>}
    </fieldset>
  );
}
