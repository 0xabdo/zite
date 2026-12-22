import { useEffect, useRef, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@project/components/ui/button';
import { Progress } from '@project/components/ui/progress';
import { DetailsStep, EventStep, FoodStep } from '../components/OrderSteps';
import { SuccessScreen } from '../components/SuccessScreen';
import { emptyAnswers, validateStep, type Errors, type OrderAnswers } from '../lib/order-form';
import { saveCateringOrder } from '../lib/orders.functions';

export const Route = createFileRoute('/order')({
  ssr: false,
  head: () => ({ meta: [{ title: 'Order catering — Delixius Catering' }] }),
  component: OrderPage,
});

const KEY = 'weby-catering-order-draft';
const STEPS = [
  { title: 'Your details', Comp: DetailsStep },
  { title: 'Your event', Comp: EventStep },
  { title: 'Food & service', Comp: FoodStep },
];
type Draft = { id: string; step: number; answers: OrderAnswers };

function loadDraft(): Draft | null {
  try { return JSON.parse(localStorage.getItem(KEY) ?? 'null'); } catch { return null; }
}

function OrderPage() {
  const [draft] = useState(loadDraft);
  const [id, setId] = useState(() => draft?.id ?? crypto.randomUUID());
  const [step, setStep] = useState(draft?.step ?? 0);
  const [a, setA] = useState<OrderAnswers>(draft?.answers ?? emptyAnswers);
  const [errors, setErrors] = useState<Errors>({});
  const [resumed, setResumed] = useState(!!draft);
  const [orderNumber, setOrderNumber] = useState<number | null | undefined>(undefined);
  const honeypot = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const embedded = typeof window !== 'undefined' && new URLSearchParams(location.search).has('fillout-embed-type');

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify({ id, step, answers: a })); }, [id, step, a]);

  const set = <K extends keyof OrderAnswers>(k: K, v: OrderAnswers[K]) => {
    setA(prev => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: validateStep(step, { ...a, [k]: v })[k] }));
  };
  const blur = (k: keyof OrderAnswers) => {
    const msg = validateStep(step, a)[k];
    if (msg) setErrors(e => ({ ...e, [k]: msg }));
  };

  const queryClient = useQueryClient();
  const save = useMutation({
    mutationFn: (final: boolean) => saveCateringOrder({ data: {
      submissionId: id, final, lastStep: step + 1, website: honeypot.current?.value || undefined,
      source: document.referrer || undefined,
      fullName: a.fullName.trim(), email: a.email.trim(), phone: a.phone.trim(),
      eventType: a.eventType || undefined, eventDate: a.eventDate || undefined,
      guestCount: a.guestCount ? Number(a.guestCount) : undefined, venue: a.venue.trim() || undefined,
      serviceStyle: a.serviceStyle || undefined, menuItems: a.menuItems, dietaryNeeds: a.dietaryNeeds,
      budget: a.budget || undefined, notes: a.notes.trim() || undefined,
    } }),
  });

  const next = async () => {
    const e = validateStep(step, a);
    const booked = queryClient.getQueryData<string[]>(['cateringOrders', 'bookedDates']) ?? [];
    if (step === 1 && a.eventDate && booked.includes(a.eventDate)) e.eventDate = 'That date is already booked. Please pick another.';
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { document.getElementById(first)?.focus(); return; }
    const final = step === STEPS.length - 1;
    if (!final) {
      save.mutate(false); // partial save in background
      setStep(step + 1);
      setTimeout(() => heading.current?.focus(), 0);
      return;
    }
    try {
      const res = await save.mutateAsync(true);
      localStorage.removeItem(KEY);
      setOrderNumber(res.orderNumber);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not send your order', { description: 'Your answers are kept — please try again.' });
    }
  };

  const startOver = () => {
    localStorage.removeItem(KEY);
    setId(crypto.randomUUID()); setA(emptyAnswers); setStep(0); setErrors({}); setResumed(false); setOrderNumber(undefined);
  };

  const shell = embedded ? 'px-4 py-6' : 'min-h-screen bg-background px-4 py-10 sm:py-16';
  if (orderNumber !== undefined) return <div className={shell}><SuccessScreen orderNumber={orderNumber} name={a.fullName} onNew={startOver} /></div>;

  const { title, Comp } = STEPS[step];
  return (
    <div className={shell}>
      <div className="mx-auto max-w-[600px]">
        {!embedded && (
          <header className="mb-8 text-center">
            <Link to="/" className="mb-4 inline-block"><img src="https://images.fillout.com/orgid-960629/flowpublicid-7jii8daznn/widgetid-default/gbFPAAU5DyDCGPAS9ogDRh/pasted-image-1797904216857-xlnx6u59.png" alt="Delixius Catering" className="mx-auto h-24 w-24 rounded-xl object-cover" /></Link>
            
            <h1 className="font-serif text-3xl font-bold sm:text-4xl">Order catering from Delixius</h1>
            <p className="mt-2 text-muted-foreground">Weddings, birthdays and every celebration in between. Takes about 3 minutes.</p>
          </header>
        )}
        {resumed && step + Object.values(a).filter(v => v.length).length > 0 && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-accent px-4 py-3 text-sm">
            <span>Welcome back — we kept your answers so you can continue where you left off.</span>
            <button type="button" className="font-semibold text-primary underline-offset-4 hover:underline" onClick={startOver}>Start over</button>
          </div>
        )}
        <div className="rounded-2xl border bg-card p-6 shadow-lg sm:p-8">
          <div className="mb-6 space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground"><span>Step {step + 1} of {STEPS.length}</span></div>
            <Progress value={((step + 1) / STEPS.length) * 100} className="h-1.5" />
            <h2 ref={heading} tabIndex={-1} className="pt-2 font-serif text-2xl font-semibold outline-none">{title}</h2>
          </div>
          <form className="space-y-6" noValidate onSubmit={e => { e.preventDefault(); void next(); }}>
            <input ref={honeypot} name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <Comp a={a} set={set} errors={errors} blur={blur} />
            <div className="flex items-center justify-between gap-3 pt-2">
              {step > 0 ? (
                <Button type="button" variant="ghost" onClick={() => { setErrors({}); setStep(step - 1); }}><ArrowLeft className="mr-1 h-4 w-4" />Back</Button>
              ) : <span />}
              <Button type="submit" size="lg" disabled={save.isPending && step === STEPS.length - 1}>
                {step === STEPS.length - 1 ? (save.isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : 'Send order') : <>Next<ArrowRight className="ml-1 h-4 w-4" /></>}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
