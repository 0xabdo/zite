import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@project/components/ui/button';

export function SuccessScreen({ orderNumber, name, onNew }: { orderNumber: number | null; name: string; onNew: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-[680px] overflow-hidden rounded-[2rem] border border-border/70 bg-background/90 p-8 text-center shadow-[0_30px_90px_-45px_rgba(20,45,43,0.45)] backdrop-blur-sm sm:p-12"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/15 bg-[hsl(175_35%_25%/0.06)] text-primary">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <p className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary/75">
        <Sparkles className="h-3.5 w-3.5" />
        Request received
      </p>
      <h1 className="mt-4 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
        Thank you{name ? `, ${name.split(' ')[0]}` : ''}.
      </h1>
      {orderNumber != null && (
        <p className="mx-auto mt-4 inline-flex rounded-full border border-border/80 bg-card px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          Order #{orderNumber}
        </p>
      )}
      <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
        We&rsquo;ve received your catering request and emailed you a copy. A member of the Delixius team will reach out within 1 business day to confirm the details and prepare your personal proposal.
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button asChild className="h-11 rounded-full bg-primary px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90">
          <Link to="/">Back to home</Link>
        </Button>
        <Button variant="outline" className="h-11 rounded-full border-border/80 px-8 text-[11px] font-semibold uppercase tracking-[0.18em]" onClick={onNew}>
          Place another order
        </Button>
      </div>
    </motion.div>
  );
}
