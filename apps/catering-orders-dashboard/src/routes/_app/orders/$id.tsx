import { createFileRoute, Link, notFound, useNavigate } from '@tanstack/react-router';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft, Mail, Phone, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { ReactNode } from 'react';
import { Button } from '@project/components/ui/button';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@project/components/ui/alert-dialog';
import { StatusSelect } from '../../../components/Status';
import { deleteOrder } from '../../../lib/orders.functions';
import { formatDate, orderQuery } from '../../../lib/queries';

export const Route = createFileRoute('/_app/orders/$id')({
  ssr: 'data-only',
  loader: async ({ context, params }) => {
    const o = await context.queryClient.query(orderQuery(params.id));
    if (!o) throw notFound();
  },
  notFoundComponent: () => <div className="p-10 text-center">Order not found. <Link to="/" className="text-primary underline">Back to orders</Link></div>,
  component: OrderDetail,
});

function Row({ label, children }: { label: string; children: ReactNode }) {
  return <div className="grid gap-1 py-3 sm:grid-cols-[200px_1fr]"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="min-w-0 break-words text-sm font-medium">{children || '—'}</dd></div>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-xl border bg-card p-5 shadow-sm"><h2 className="mb-1 font-serif text-lg font-semibold">{title}</h2><dl className="divide-y">{children}</dl></section>;
}

function OrderDetail() {
  const { id } = Route.useParams();
  const { data: o } = useSuspenseQuery(orderQuery(id));
  const qc = useQueryClient();
  const navigate = useNavigate();
  const del = useMutation({
    mutationFn: () => deleteOrder({ data: { id } }),
    onSuccess: async () => { toast.success('Order deleted'); await navigate({ to: "/orders" }); qc.invalidateQueries({ queryKey: ['cateringOrders'] }); },
    onError: e => toast.error(e.message),
  });
  if (!o) return null;
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-6 sm:px-6">
      <Link to="/orders" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />All orders</Link>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-primary">Order #{o.orderNumber}</p>
          <h1 className="font-serif text-3xl font-bold">{o.fullName || 'Unnamed'}</h1>
          <p className="text-sm text-muted-foreground">Received {formatDate(o.submittedAt)}{o.status === 'Partial' && ` · stopped at step ${o.lastStep ?? 1} of 3`}</p>
        </div>
        <div className="flex items-center gap-2">
          <StatusSelect id={o.id} status={o.status} />
          <AlertDialog>
            <AlertDialogTrigger asChild><Button variant="outline" size="icon" aria-label="Delete order"><Trash2 className="h-4 w-4" /></Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Delete this order?</AlertDialogTitle><AlertDialogDescription>This permanently removes order #{o.orderNumber}.</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => del.mutate()}>Delete</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {o.email && <Button asChild variant="outline" size="sm"><a href={`mailto:${o.email}`}><Mail className="mr-2 h-4 w-4" />Email</a></Button>}
        {o.phone && <Button asChild variant="outline" size="sm"><a href={`tel:${o.phone}`}><Phone className="mr-2 h-4 w-4" />Call</a></Button>}
      </div>
      <Section title="Your details">
        <Row label="Full name">{o.fullName}</Row><Row label="Email">{o.email}</Row><Row label="Phone number">{o.phone}</Row>
      </Section>
      <Section title="Your event">
        <Row label="What kind of event?">{o.eventType}</Row><Row label="Event date">{formatDate(o.eventDate)}</Row>
        <Row label="Number of guests">{o.guestCount}</Row><Row label="Venue or address">{o.venue}</Row>
      </Section>
      <Section title="Food & service">
        <Row label="Service style">{o.serviceStyle}</Row>
        <Row label="What would you like served?">{o.menuItems.join(', ')}</Row>
        <Row label="Dietary needs">{o.dietaryNeeds.join(', ')}</Row>
        <Row label="Budget per guest">{o.budget}</Row>
        <Row label="Anything else we should know?"><span className="whitespace-pre-wrap">{o.notes}</span></Row>
      </Section>
    </div>
  );
}
