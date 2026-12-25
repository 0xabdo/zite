import { format, parseISO } from 'date-fns';
import { useQuery } from '@tanstack/react-query';
import { listBookedDates } from '../lib/availability.functions';
import { Input } from '@project/components/ui/input';
import { Textarea } from '@project/components/ui/textarea';
import { DatePicker } from '@project/components/ui/date-picker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { ChoiceGroup, Field } from './FormControls';
import { BUDGETS, DIETARY, EVENT_TYPES, MENU_ITEMS, SERVICE_STYLES, type Errors, type OrderAnswers } from '../lib/order-form';

const fieldClass = 'h-12 rounded-xl border-border/80 bg-background/70 px-4 text-[15px] shadow-none transition-colors placeholder:text-muted-foreground/60 focus-visible:ring-primary/20';
const areaClass = 'rounded-xl border-border/80 bg-background/70 px-4 py-3 text-[15px] shadow-none transition-colors placeholder:text-muted-foreground/60 focus-visible:ring-primary/20';

type Props = {
  a: OrderAnswers;
  set: <K extends keyof OrderAnswers>(k: K, v: OrderAnswers[K]) => void;
  errors: Errors;
  blur: (k: keyof OrderAnswers) => void;
};

const err = (errors: Errors, k: keyof OrderAnswers) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined });

export function DetailsStep({ a, set, errors, blur }: Props) {
  return (
    <>
      <Field id="fullName" label="Full name" error={errors.fullName}>
        <Input id="fullName" autoComplete="name" placeholder="Sara Ahmed" value={a.fullName} onChange={e => set('fullName', e.target.value)} onBlur={() => blur('fullName')} className={fieldClass} {...err(errors, 'fullName')} />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <Input id="email" type="email" inputMode="email" autoComplete="email" placeholder="sara@example.com" value={a.email} onChange={e => set('email', e.target.value)} onBlur={() => blur('email')} className={fieldClass} {...err(errors, 'email')} />
      </Field>
      <Field id="phone" label="Phone number" error={errors.phone}>
        <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+20 100 123 4567" value={a.phone} onChange={e => set('phone', e.target.value)} onBlur={() => blur('phone')} className={fieldClass} {...err(errors, 'phone')} />
      </Field>
    </>
  );
}

export function EventStep({ a, set, errors, blur }: Props) {
  const { data: booked = [] } = useQuery({ queryKey: ['cateringOrders', 'bookedDates'], queryFn: () => listBookedDates() });
  const today = format(new Date(), 'yyyy-MM-dd');
  const isLocked = (d: Date) => { const k = format(d, 'yyyy-MM-dd'); return k < today || booked.includes(k); };
  const dateTaken = a.eventDate && booked.includes(a.eventDate);
  return (
    <>
      <ChoiceGroup id="eventType" legend="What kind of event?" options={EVENT_TYPES} value={a.eventType} onChange={v => set('eventType', v as string)} variant="cards" error={errors.eventType} />
      <Field id="eventDate" label="Event date" error={errors.eventDate ?? (dateTaken ? 'That date is already booked. Please pick another.' : undefined)}>
        <div id="eventDate" tabIndex={-1}>
          <DatePicker value={a.eventDate ? parseISO(a.eventDate) : undefined} onChange={d => set('eventDate', d ? format(d, 'yyyy-MM-dd') : '')} disabledDays={isLocked} />
          <p className="mt-1.5 text-xs text-muted-foreground">Greyed-out dates are already booked.</p>
        </div>
      </Field>
      <Field id="guestCount" label="Number of guests" error={errors.guestCount}>
        <Input id="guestCount" type="number" inputMode="numeric" min={1} placeholder="150" value={a.guestCount} onChange={e => set('guestCount', e.target.value)} onBlur={() => blur('guestCount')} className={fieldClass} {...err(errors, 'guestCount')} />
      </Field>
      <Field id="venue" label="Venue or address" error={errors.venue}>
        <Input id="venue" autoComplete="street-address" placeholder="Grand Hall, Nasr City, Cairo" value={a.venue} onChange={e => set('venue', e.target.value)} onBlur={() => blur('venue')} className={fieldClass} {...err(errors, 'venue')} />
      </Field>
    </>
  );
}

export function FoodStep({ a, set, errors }: Props) {
  return (
    <>
      <ChoiceGroup id="serviceStyle" legend="Service style" options={SERVICE_STYLES} value={a.serviceStyle} onChange={v => set('serviceStyle', v as string)} variant="list" error={errors.serviceStyle} />
      <ChoiceGroup id="menuItems" legend="What would you like served?" caption="Pick all that apply." options={MENU_ITEMS} value={a.menuItems} onChange={v => set('menuItems', v as string[])} multiple variant="pills" error={errors.menuItems} />
      <ChoiceGroup id="dietaryNeeds" legend="Dietary needs" options={DIETARY} value={a.dietaryNeeds} onChange={v => set('dietaryNeeds', v as string[])} multiple variant="pills" optional />
      <Field id="budget" label="Budget per guest" optional>
        <Select value={a.budget || undefined} onValueChange={v => set('budget', v)}>
          <SelectTrigger id="budget" className={fieldClass}><SelectValue placeholder="Choose a range" /></SelectTrigger>
          <SelectContent>{BUDGETS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
        </Select>
      </Field>
      <Field id="notes" label="Anything else we should know?" optional>
        <Textarea id="notes" rows={4} placeholder="Favorite dishes, timing, decoration ideas…" value={a.notes} onChange={e => set('notes', e.target.value)} className={areaClass} />
      </Field>
    </>
  );
}
