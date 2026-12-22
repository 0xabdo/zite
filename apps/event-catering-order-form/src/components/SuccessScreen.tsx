import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@project/components/ui/button';

export function SuccessScreen({ orderNumber, name, onNew }: { orderNumber: number | null; name: string; onNew: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-[600px] rounded-2xl border bg-card p-8 text-center shadow-lg sm:p-10">
      <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
      <h1 className="mt-4 font-serif text-3xl font-bold">Thank you{name ? `, ${name.split(' ')[0]}` : ''}!</h1>
      {orderNumber != null && <p className="mt-2 text-sm font-semibold text-primary">Order #{orderNumber}</p>}
      <p className="mt-4 text-muted-foreground">
        We've received your catering request and emailed you a copy of your order. A member of the Delixius Catering team will contact you within 1 business day to go over the menu, confirm the details and send you a quote.
      </p>
      <Button variant="outline" className="mt-8" onClick={onNew}>Place another order</Button>
    </motion.div>
  );
}
