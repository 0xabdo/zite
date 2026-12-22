import { createFileRoute, Link, Outlet } from '@tanstack/react-router';
import { useState } from 'react';
import { CakeSlice, CalendarDays, ClipboardList, Hourglass, LayoutDashboard, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle } from '@project/components/ui/sheet';
import { Button } from '@project/components/ui/button';

export const Route = createFileRoute('/_app')({
  ssr: 'data-only',
  component: AppLayout,
});

const NAV = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/orders', label: 'All orders', icon: ClipboardList },
  { to: '/upcoming', label: 'Upcoming events', icon: CalendarDays },
  { to: '/unfinished', label: 'Unfinished orders', icon: Hourglass },
  { to: '/products', label: 'Products', icon: CakeSlice },
] as const;

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-5">
        <img src="https://images.fillout.com/orgid-960629/flowpublicid-7jii8daznn/widgetid-default/gbFPAAU5DyDCGPAS9ogDRh/pasted-image-1797904216857-xlnx6u59.png" alt="Delixius Catering" className="h-11 w-11 rounded-lg object-cover" />
        <div><p className="font-script text-2xl leading-tight text-primary">Delixius</p><p className="text-xs text-muted-foreground">Catering orders</p></div>
      </div>
      <nav className="space-y-1 px-3">
        {NAV.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} onClick={onNavigate} activeOptions={{ exact: to === '/' }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            activeProps={{ className: '!bg-accent !text-primary' }}>
            <Icon className="h-4 w-4" />{label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function AppLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background md:flex">
      <aside className="hidden w-60 shrink-0 border-r bg-card md:sticky md:top-0 md:block md:h-screen"><Nav /></aside>
      <div className="flex items-center gap-2 border-b bg-card px-4 py-3 md:hidden">
        <Button variant="ghost" size="icon" aria-label="Open menu" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></Button>
        <span className="font-serif font-bold">Delixius Catering</span>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-0"><SheetTitle className="sr-only">Menu</SheetTitle><Nav onNavigate={() => setOpen(false)} /></SheetContent>
      </Sheet>
      <main className="min-w-0 flex-1"><Outlet /></main>
    </div>
  );
}
