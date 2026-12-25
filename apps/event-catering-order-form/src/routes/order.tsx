import { useEffect, useRef, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@project/components/ui/button';
import { cn } from '@project/components/lib/utils';
import { DetailsStep, EventStep, FoodStep } from '../components/OrderSteps';
import { SuccessScreen } from '../components/SuccessScreen';
import { emptyAnswers, validateStep, type Errors, type OrderAnswers } from '../lib/order-form';
import { saveCateringOrder } from '../lib/orders.functions';
import { LOGO } from '../lib/media';

export const Route = createFileRoute('/order')({
  ssr: false,
  head: () => ({ meta: [{ title: 'Plan your menu — Delixius Catering' }, { name: 'description', content: 'Request a tailored catering proposal for your wedding or celebration. Takes a few minutes.' }] }),
  component: OrderPage,
});

const KEY = 'weby-catering-order-draft';
const STEPS = [
  { title: 'Your details', note: 'So we can reach you', Comp: DetailsStep },
  { title: 'Your event', note: 'The occasion & setting', Comp: EventStep },
  { title: 'Food & service', note: 'What you have in mind', Comp: FoodStep },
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

  const shell = embedded
    ? 'bg-background px-4 py-6'
    : 'min-h-screen bg-[hsl(42_24%_90%)] px-3 py-4 sm:px-6 sm:py-8';
  if (orderNumber !== undefined) return <div className={shell}>{!embedded && <OrderTopBar /> }<div className={embedded ? '' : 'mx-auto mt-8 max-w-[760px] sm:mt-12'}><SuccessScreen orderNumber={orderNumber} name={a.fullName} onNew={startOver} /></div></div>;

  const { title, note, Comp } = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className={shell}>
      {!embedded && <OrderTopBar />}
      <div className={cn('mx-auto', embedded ? 'max-w-[680px]' : 'mt-6 max-w-[760px] sm:mt-10')}>
        {!embedded && (
          <header className="mb-8 px-1 sm:mb-10">
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-primary/75">
              <Sparkles className="h-3.5 w-3.5" />
              A personal proposal
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-foreground sm:text-5xl">
              Plan your celebration.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Tell us about your occasion and the food you love. We&rsquo;ll come back with a tailored menu and clear next steps.
            </p>
          </header>
        )}

        {resumed && step + Object.values(a).filter(v => v.length).length > 0 && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-[hsl(175_35%_25%/0.05)] px-4 py-3.5 text-sm text-foreground/85 sm:px-5">
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Welcome back — your answers are saved.</span>
            <button type="button" className="font-semibold text-primary underline-offset-4 transition-colors hover:underline" onClick={startOver}>Start over</button>
          </div>
        )}

        <div className={cn('overflow-hidden border border-border/70 bg-background/92 backdrop-blur-sm', embedded ? 'rounded-[1.5rem]' : 'rounded-[2rem] shadow-[0_30px_90px_-45px_rgba(20,45,43,0.35)]')}>
          <div className="border-b border-border/70 px-5 py-6 sm:px-8 sm:py-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary/70">Step {step + 1} of {STEPS.length}</p>
                <h2 ref={heading} tabIndex={-1} className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-foreground outline-none sm:text-[2rem]">{title}</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">{note}</p>
              </div>
              <p className="hidden font-serif text-2xl text-primary/40 sm:block">0{step + 1}</p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Progress">
              {STEPS.map((s, i) => {
                const state = i < step ? 'done' : i === step ? 'active' : 'todo';
                return (
                  <div key={s.title} className="min-w-0">
                    <div className={cn('h-1 rounded-full transition-colors duration-300', state === 'todo' ? 'bg-border' : 'bg-primary/70')} />
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[9px] font-semibold transition-colors',
                        state === 'done' ? 'border-primary bg-primary text-primary-foreground' : state === 'active' ? 'border-primary/40 bg-primary/10 text-primary' : 'border-border text-muted-foreground')}>
                        {state === 'done' ? <Check className="h-3 w-3" /> : i + 1}
                      </span>
                      <span className={cn('truncate text-[10px] font-semibold uppercase tracking-[0.14em]', state === 'active' ? 'text-foreground' : 'text-muted-foreground')}>{s.title}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="sr-only" aria-live="polite">{Math.round(progress)}% complete</div>
          </div>

          <form className="px-5 py-7 sm:px-8 sm:py-8" noValidate onSubmit={e => { e.preventDefault(); void next(); }}>
            <input ref={honeypot} name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <div className="space-y-7">
              <Comp a={a} set={set} errors={errors} blur={blur} />
            </div>
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-border/70 pt-6">
              {step > 0 ? (
                <Button type="button" variant="ghost" className="h-11 rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground" onClick={() => { setErrors({}); setStep(step - 1); }}>
                  <ArrowLeft className="mr-2 h-4 w-4" />Back
                </Button>
              ) : <span />}
              <Button type="submit" size="lg" className="h-12 rounded-full bg-primary px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90" disabled={save.isPending && step === STEPS.length - 1}>
                {step === STEPS.length - 1 ? (save.isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : 'Send request') : <>Continue<ArrowRight className="ml-2 h-4 w-4" /></>}
              </Button>
            </div>
          </form>
        </div>

        {!embedded && (
          <p className="mt-5 px-1 text-center text-[11px] leading-relaxed tracking-[0.04em] text-muted-foreground">
            Your details are kept private and only used to prepare your proposal.
          </p>
        )}
      </div>
    </div>
  );
}

function OrderTopBar() {
  return (
    <div className="mx-auto flex max-w-[760px] items-center justify-between gap-4 px-1">
      <Link to="/" className="inline-flex items-center gap-3 group">
        <img src={LOGO} alt="Delixius Catering" className="h-11 w-11 rounded-full object-cover ring-1 ring-border/70 transition-transform duration-300 group-hover:scale-[1.03]" />
        <span className="leading-none">
          <span className="block font-serif text-xl font-semibold tracking-wide text-foreground">Delixius</span>
          <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.26em] text-muted-foreground">Catering</span>
        </span>
      </Link>
      <Link to="/" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to home
      </Link>
    </div>
  );
}
