import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Clock3, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@project/components/ui/button';
import { cn } from '@project/components/lib/utils';
import { EntryGroup, EntryReveal, entryEase, entryVariants } from '../components/EntryMotion';
import { listMenu } from '../lib/menu.functions';
import { Reviews } from '../components/Reviews';

const menuQuery = queryOptions({ queryKey: ['products', 'menu'], queryFn: () => listMenu() });

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Delixius Catering — Elegant Catering for Weddings & Events' },
      { name: 'description', content: 'Refined catering for weddings, engagements, birthdays and private events. Request your menu in minutes.' },
    ],
  }),
  loader: ({ context }) => context.queryClient.query(menuQuery),
  component: Home,
});

const LOGO = 'https://images.fillout.com/orgid-960629/flowpublicid-7jii8daznn/widgetid-default/gbFPAAU5DyDCGPAS9ogDRh/pasted-image-1797904216857-xlnx6u59.png';
const HERO_IMG = 'https://images.fillout.com/960629/7jii8daznn/generated-images/aQ4U5YJgVsz5WY2jqWSAum/img_UlkSflA3liEIvyXe.jpg';

function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return (
    <p className={cn('inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em]', light ? 'text-white/70' : 'text-primary')}>
      <span className={cn('h-px w-8', light ? 'bg-white/45' : 'bg-primary/40')} />
      {children}
    </p>
  );
}

function Home() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <TrustStrip />
        <Occasions />
        <WhyDelixius />
        <Menu />
        <Steps />
        <Faq />
        <Reviews />
        <ContactBand />
      </main>
      <SiteFooter />
      <MobileStickyCta />
    </div>
  );
}

function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#menu', label: 'Menu' },
    { href: '#why', label: 'Why us' },
    { href: '#how', label: 'Process' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled ? 'border-b border-border/80 bg-background/92 backdrop-blur-md' : 'bg-transparent')}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Delixius home">
          <img src={LOGO} alt="Delixius Catering" className={cn('rounded-sm object-cover transition-all duration-300', scrolled ? 'h-10 w-10' : 'h-11 w-11')} />
          <div className="leading-none">
            <p className={cn('font-serif text-xl font-semibold tracking-wide', scrolled ? 'text-foreground' : 'text-white')}>Delixius</p>
            <p className={cn('mt-1 text-[10px] uppercase tracking-[0.24em]', scrolled ? 'text-muted-foreground' : 'text-white/60')}>Catering</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={cn('text-[12px] font-medium uppercase tracking-[0.18em] transition-colors', scrolled ? 'text-muted-foreground hover:text-foreground' : 'text-white/75 hover:text-white')}>
              {l.label}
            </a>
          ))}
        </nav>

        <Button asChild className={cn('h-10 rounded-none px-6 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors', scrolled ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-white text-[hsl(176_35%_12%)] hover:bg-white/92')}>
          <Link to="/order">Plan your menu</Link>
        </Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section data-entry-reveal className="relative min-h-[100svh] overflow-hidden bg-[hsl(176_35%_9%)]">
      <motion.img
        src={HERO_IMG}
        alt="Elegant catered event table"
        initial={{ scale: 1.06, opacity: 0.55 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: entryEase }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(176_35%_7%/0.88)] via-[hsl(176_35%_9%/0.62)] to-[hsl(176_35%_9%/0.28)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(176_35%_7%/0.72)] via-transparent to-[hsl(176_35%_7%/0.18)]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-end gap-10 px-5 pb-14 pt-32 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:pb-20">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: entryEase }}>
            <Eyebrow light>Weddings · Engagements · Private events</Eyebrow>
          </motion.div>

          <div className="mt-8 overflow-hidden">
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.05, delay: 0.18, ease: entryEase }}
              className="font-serif text-[clamp(2.8rem,7vw,5.8rem)] font-medium leading-[0.95] tracking-[-0.03em] text-white"
            >
              Catering, crafted
              <span className="block text-[hsl(90_22%_84%)]">for moments that last.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.42, ease: entryEase }}
            className="mt-8 max-w-xl text-base leading-relaxed text-white/74 sm:text-lg"
          >
            Delixius brings refined menus, beautiful presentation, and calm, attentive service to the celebrations people remember.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease: entryEase }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button asChild className="group h-12 rounded-none bg-primary-foreground px-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-[hsl(176_35%_12%)] hover:bg-white">
              <Link to="/order">
                Start your order
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <a href="#menu" className="group inline-flex items-center gap-2 border-b border-white/35 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/82 transition-colors hover:border-white hover:text-white">
              Explore menu
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72, ease: entryEase }}
          className="border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8 lg:mb-6"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">The Delixius standard</p>
          <div className="mt-6 space-y-5">
            {[
              ['Tailored menus', 'Designed around your occasion, taste, and guest count.'],
              ['Made fresh', 'Prepared with care and presented beautifully.'],
              ['Seamless service', 'A calm team that handles the details.'],
            ].map(([title, text]) => (
              <div key={title} className="border-t border-white/12 pt-5 first:border-t-0 first:pt-0">
                <p className="font-serif text-2xl text-white">{title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/62">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const TRUST = [
  { icon: Sparkles, title: 'Tailored for your event', text: 'Every menu shaped around your vision and guests.' },
  { icon: Leaf, title: 'Fresh & thoughtful', text: 'Quality ingredients, prepared with real care.' },
  { icon: ShieldCheck, title: 'Reliable from start to finish', text: 'Clear planning, smooth service, no stress.' },
  { icon: Clock3, title: 'Personal proposal', text: 'A clear next step after you submit your request.' },
];

function TrustStrip() {
  return (
    <section id="trust" className="scroll-mt-24 border-b border-border bg-secondary/25">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <EntryGroup className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {TRUST.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.title} variants={entryVariants} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-primary/15 bg-background text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </motion.div>
            );
          })}
        </EntryGroup>
      </div>
    </section>
  );
}

const OCCASIONS = [
  { n: '01', title: 'Weddings', text: 'Elegant receptions, plated dinners, and beautiful dessert tables.' },
  { n: '02', title: 'Engagements', text: 'Refined canapés and warm hospitality for intimate celebrations.' },
  { n: '03', title: 'Birthdays', text: 'A joyful spread styled to match the mood of the day.' },
  { n: '04', title: 'Corporate & private', text: 'Polished catering for launches, gatherings, and special nights.' },
];

function Occasions() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <EntryReveal>
          <Eyebrow>What we cater</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.02em] sm:text-5xl">
            Made for the occasions that matter most.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            From grand weddings to private gatherings, we bring the food, the atmosphere, and the calm behind the scenes.
          </p>
        </EntryReveal>

        <EntryGroup className="grid sm:grid-cols-2">
          {OCCASIONS.map((item, i) => (
            <motion.div
              key={item.title}
              variants={entryVariants}
              className={cn('group border-border p-7 transition-colors duration-300 hover:bg-secondary/35', 'border-t sm:border-l', i % 2 === 0 && 'sm:border-l-0', i < 2 && 'sm:border-t-0')}
            >
              <p className="text-[11px] font-semibold tracking-[0.24em] text-primary">{item.n}</p>
              <h3 className="mt-5 font-serif text-3xl font-medium text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </motion.div>
          ))}
        </EntryGroup>
      </div>
    </section>
  );
}

const WHY_POINTS = [
  'Menus tailored to your taste, guest count, and budget',
  'Fresh preparation with thoughtful, elegant presentation',
  'Vegetarian, vegan, and allergy-friendly options available',
  'A calm team that handles setup, service, and the details',
];

function WhyDelixius() {
  return (
    <section id="why" className="scroll-mt-24 border-y border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-32">
        <EntryReveal className="relative">
          <div className="overflow-hidden border border-border bg-muted">
            <img
              src="https://images.fillout.com/960629/7jii8daznn/generated-images/m5pseMFiWhvqiUfRyeEMVZ/img_teaNRxLkmRZpkZIi.jpg"
              alt="Plated gourmet dish"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>
          <div className="absolute bottom-6 left-6 border border-border/70 bg-background/92 px-5 py-4 backdrop-blur-sm sm:bottom-8 sm:left-8">
            <p className="font-script text-3xl text-primary">Made with care</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">From first detail to last bite</p>
          </div>
        </EntryReveal>

        <div className="flex flex-col justify-center">
          <EntryReveal>
            <Eyebrow>Why Delixius</Eyebrow>
            <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.02em] sm:text-5xl">
              Food people love. Service you can trust.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Great catering should feel effortless. We combine thoughtful menus with warm, organized service so your celebration flows beautifully.
            </p>
          </EntryReveal>

          <EntryGroup className="mt-10 space-y-0 border-t border-border">
            {WHY_POINTS.map((point) => (
              <motion.div key={point} variants={entryVariants} className="flex items-start gap-4 border-b border-border py-4">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <p className="text-sm leading-relaxed text-foreground/85 sm:text-base">{point}</p>
              </motion.div>
            ))}
          </EntryGroup>

          <EntryReveal className="mt-10">
            <a href="#menu" className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="border-b border-primary/40 pb-1 transition-colors group-hover:border-primary">See the menu</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </EntryReveal>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <EntryGroup className="grid gap-4 sm:grid-cols-3">
          {[
            { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/8QYExEbGRXTHpyaxAtKXPH/img_xbp9AITX-LQh_e70.jpg', alt: 'Wedding dessert table' },
            { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/trGpo1R9EE4yYF7oFv8Aq9/img_F1O3SnslamFi0-S0.jpg', alt: 'Buffet station' },
            { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/5Qh1cXqZfMjKK3Tb9ZBsXB/img_y_yXSVh8heGp8HtG.jpg', alt: 'CanapÃ©s at cocktail hour' },
          ].map((image) => (
            <motion.div key={image.alt} variants={entryVariants} className="overflow-hidden border border-border bg-muted">
              <img src={image.src} alt={image.alt} className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
            </motion.div>
          ))}
        </EntryGroup>
      </div>
    </section>
  );
}

function Menu() {
  const { data } = useSuspenseQuery(menuQuery);

  return (
    <section id="menu" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <EntryReveal className="flex flex-col gap-6 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>Our menu</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.02em] sm:text-5xl">
            A taste of what we serve.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          A curated selection to inspire your event. Every menu can be tailored to your occasion, taste, and guests.
        </p>
      </EntryReveal>

      {data.length === 0 ? (
        <EntryReveal className="mt-12 border border-border bg-card p-10">
          <p className="font-serif text-3xl font-medium">Your menu, your way.</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Our menu is being refreshed â€” tell us what youâ€™d love and weâ€™ll build a proposal around it.
          </p>
          <Button asChild className="mt-7 h-11 rounded-none bg-primary px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90">
            <Link to="/order">Start your order</Link>
          </Button>
        </EntryReveal>
      ) : (
        <EntryGroup className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((p) => (
            <motion.article key={p.id} variants={entryVariants} className="group">
              <div className="overflow-hidden border border-border bg-muted">
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.name} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-secondary/50 text-muted-foreground">
                    <Sparkles className="h-6 w-6" />
                  </div>
                )}
              </div>
              <div className="pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">{p.category}</p>
                    <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-foreground">{p.name}</h3>
                  </div>
                  {p.price != null && (
                    <p className="shrink-0 pt-1 text-sm font-medium text-foreground">
                      {p.price.toLocaleString('en-US')} <span className="text-muted-foreground">EGP</span>
                    </p>
                  )}
                </div>
                {p.description && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>}
              </div>
            </motion.article>
          ))}
        </EntryGroup>
      )}

      <EntryReveal className="mt-14">
        <Button asChild className="group h-12 rounded-none bg-primary px-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90">
          <Link to="/order">
            Build your menu
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Button>
      </EntryReveal>
    </section>
  );
}

const STEPS = [
  { n: '01', title: 'Share your vision', text: 'Tell us about your date, guest count, and the food you love. It takes just a few minutes.' },
  { n: '02', title: 'Receive your proposal', text: 'We review your request and come back with a tailored menu and clear next steps.' },
  { n: '03', title: 'Enjoy the celebration', text: 'We handle the food, setup, and service â€” you focus on your guests.' },
];

function Steps() {
  return (
    <section id="how" className="scroll-mt-24 bg-foreground py-24 text-background sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EntryReveal className="max-w-2xl">
          <Eyebrow light>How it works</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl">
            Simple planning. Beautiful results.
          </h2>
        </EntryReveal>

        <EntryGroup className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          {STEPS.map((step) => (
            <motion.div key={step.n} variants={entryVariants} className="bg-foreground p-8 sm:p-10">
              <p className="font-script text-5xl text-[hsl(90_22%_80%)]">{step.n}</p>
              <h3 className="mt-8 font-serif text-3xl font-medium text-white">{step.title}</h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/62">{step.text}</p>
            </motion.div>
          ))}
        </EntryGroup>
      </div>
    </section>
  );
}

const FAQS = [
  { q: 'How far in advance should I place my order?', a: 'The earlier the better â€” especially for weddings and large events. Share your date as soon as you can and weâ€™ll confirm availability and next steps.' },
  { q: 'Can you accommodate dietary needs or allergies?', a: 'Yes. Let us know about allergies, vegetarian, vegan, or other preferences in your order, and weâ€™ll tailor the menu accordingly.' },
  { q: 'Do you offer a custom menu and quote?', a: 'Absolutely. Every event is different. Once you submit your request, weâ€™ll prepare a personal proposal based on your selections and guest count.' },
  { q: 'Do you handle setup and service?', a: 'We can support your event with setup and service so everything feels smooth and well-presented. Include your needs in the order form.' },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <EntryReveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.02em] sm:text-5xl">
            Answers before you order.
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
            A few quick details to help you plan with confidence. Still unsure? Send your request and weâ€™ll guide you.
          </p>
          <div className="mt-10 border border-border bg-secondary/25 p-6">
            <p className="font-serif text-2xl text-foreground">Ready when you are.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Tell us what youâ€™re planning â€” weâ€™ll take it from there.</p>
            <Button asChild className="mt-6 h-11 rounded-none bg-primary px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90">
              <Link to="/order">Start your order</Link>
            </Button>
          </div>
        </EntryReveal>

        <EntryGroup className="border-t border-border">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={item.q} variants={entryVariants} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-2xl font-medium leading-snug text-foreground">{item.q}</span>
                  <span className={cn('mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-border text-primary transition-transform duration-300', isOpen && 'rotate-180')}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: entryEase }}>
                      <p className="max-w-xl pb-7 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </EntryGroup>
      </div>
    </section>
  );
}

function ContactBand() {
  return (
    <section className="border-t border-border bg-secondary/20 px-5 py-24 sm:px-8 sm:py-32">
      <EntryReveal className="mx-auto grid max-w-7xl gap-10 border border-border bg-background p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:p-16">
        <div>
          <Eyebrow>Letâ€™s plan your event</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-serif text-4xl font-medium leading-[1.04] tracking-[-0.02em] sm:text-6xl">
            Your next celebration deserves something special.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Share a few details and weâ€™ll come back with a thoughtful proposal â€” tailored to your occasion, your guests, and your taste.
          </p>
        </div>
        <div className="lg:justify-self-end">
          <Button asChild className="group h-12 rounded-none bg-primary px-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary/90">
            <Link to="/order">
              Start your order
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
          <p className="mt-5 text-sm text-muted-foreground">Takes a few minutes Â· No commitment required</p>
        </div>
      </EntryReveal>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background pb-24 sm:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-4">
          <img src={LOGO} alt="Delixius Catering" className="h-12 w-12 object-cover" />
          <div>
            <p className="font-serif text-2xl font-medium text-foreground">Delixius Catering</p>
            <p className="mt-1 text-sm text-muted-foreground">Elegant catering for weddings & events</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[12px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          <a href="#menu" className="hover:text-foreground">Menu</a>
          <a href="#why" className="hover:text-foreground">Why us</a>
          <a href="#how" className="hover:text-foreground">Process</a>
          <a href="#faq" className="hover:text-foreground">FAQ</a>
          <Link to="/order" className="text-primary hover:opacity-80">Order now</Link>
        </div>
      </div>
      <div className="border-t border-border px-5 py-5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <p>Â© {new Date().getUTCFullYear()} Delixius Catering</p>
          <p>Crafted for memorable celebrations</p>
        </div>
      </div>
    </footer>
  );
}

function MobileStickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={cn('fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur-md transition-all duration-300 sm:hidden', show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0')}>
      <div className={cn('mx-auto flex max-w-md items-center justify-between gap-4 px-5 py-3', show ? 'pointer-events-auto' : 'pointer-events-none')}>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">Plan your event</p>
          <p className="text-xs text-muted-foreground">Get a personal proposal</p>
        </div>
        <Button asChild className="h-10 shrink-0 rounded-none bg-primary px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary/90">
          <Link to="/order">Order now</Link>
        </Button>
      </div>
    </div>
  );
}

