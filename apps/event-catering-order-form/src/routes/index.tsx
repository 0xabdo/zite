import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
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

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <p className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.28em] text-primary">
      <span>{index}</span>
      <span className="h-px w-8 bg-primary/40" />
      <span>{label}</span>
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
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#menu', label: 'Menu' },
    { href: '#why', label: 'Why us' },
    { href: '#how', label: 'How it works' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500',
        scrolled ? 'border-border bg-background/95 backdrop-blur-sm' : 'border-white/15 bg-transparent',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Delixius Catering home">
          <img src={LOGO} alt="Delixius Catering" className="h-9 w-9 object-cover" />
          <span className={cn('font-serif text-xl tracking-wide transition-colors', scrolled ? 'text-foreground' : 'text-white')}>
            Delixius
          </span>
        </a>
        <nav className="flex items-center gap-6 sm:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                'hidden text-xs font-medium uppercase tracking-[0.16em] transition-colors md:inline',
                scrolled ? 'text-muted-foreground hover:text-foreground' : 'text-white/75 hover:text-white',
              )}
            >
              {l.label}
            </a>
          ))}
          <Button asChild className="h-9 rounded-none bg-primary px-5 text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary/90">
            <Link to="/order">
              Order now
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section data-entry-reveal className="relative flex min-h-[96vh] w-full items-center overflow-hidden bg-[hsl(176_35%_10%)]">
      <motion.img
        src="https://images.fillout.com/960629/7jii8daznn/generated-images/aQ4U5YJgVsz5WY2jqWSAum/img_UlkSflA3liEIvyXe.jpg"
        alt="Candlelit wedding banquet table"
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: entryEase }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[hsl(176_35%_10%/0.62)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(176_35%_8%/0.88)] via-[hsl(176_35%_10%/0.4)] to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: entryEase }}
            className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.3em] text-white/75"
          >
            <span className="animate-hairline h-px w-10 bg-white/60" />
            <span>Weddings · Engagements · Celebrations</span>
          </motion.div>

          <h1 className="mt-8 font-serif text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[5.75rem]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ clipPath: 'inset(0 0 100% 0)', y: 28 }}
                animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }}
                transition={{ duration: 1.05, delay: 0.14, ease: entryEase }}
              >
                Elegant catering
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-[hsl(90_24%_86%)]"
                initial={{ clipPath: 'inset(0 0 100% 0)', y: 28 }}
                animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }}
                transition={{ duration: 1.05, delay: 0.26, ease: entryEase }}
              >
                for moments that matter.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.42, ease: entryEase }}
            className="mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            From intimate dinners to grand receptions, Delixius crafts refined menus, beautiful presentation, and seamless service — so you can simply be present.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.54, ease: entryEase }}
            className="mt-11 flex flex-wrap items-center gap-8"
          >
            <Button asChild className="group h-12 rounded-none bg-primary-foreground px-9 text-xs font-semibold uppercase tracking-[0.2em] text-[hsl(176_35%_12%)] hover:bg-white">
              <Link to="/order">
                Plan your menu
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <a
              href="#menu"
              className="border-b border-white/40 pb-1 text-xs font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:border-white hover:text-white"
            >
              Explore the menu
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-16 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-xs uppercase tracking-[0.16em] text-white/55"
          >
            <span>Tailored to your event</span>
            <span>Fresh, made to order</span>
            <span>Setup &amp; service</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const TRUST_ITEMS = [
  { n: '01', title: 'Tailored menus', text: 'Built around your taste, guests, and occasion.' },
  { n: '02', title: 'Fresh & made to order', text: 'Prepared with care for quality you can feel.' },
  { n: '03', title: 'Beautiful presentation', text: 'Details styled to match the mood of your day.' },
  { n: '04', title: 'Personal proposal', text: 'A clear plan and quote for your event.' },
];

function TrustStrip() {
  return (
    <section id="trust" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EntryGroup className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <motion.div key={item.n} variants={entryVariants} className="border-t border-border py-10 lg:border-t-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <p className="text-[11px] tracking-[0.25em] text-primary">{item.n}</p>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </motion.div>
          ))}
        </EntryGroup>
      </div>
    </section>
  );
}

const OCCASIONS = [
  { n: '01', title: 'Weddings', text: 'Plated dinners, lavish buffets, and stunning cakes for your big day.' },
  { n: '02', title: 'Engagements', text: 'Graceful cocktail hours with canapés and refined sweets.' },
  { n: '03', title: 'Birthdays', text: 'Joyful spreads for every age, styled to your theme.' },
  { n: '04', title: 'Corporate & private', text: 'Polished service for galas, launches, and gatherings.' },
];

function Occasions() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <EntryReveal>
        <SectionLabel index="01" label="What we cater" />
        <h2 className="mt-6 max-w-3xl font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-6xl">
          Every celebration, beautifully served.
        </h2>
      </EntryReveal>

      <EntryGroup className="mt-16 grid gap-x-14 gap-y-12 sm:grid-cols-2">
        {OCCASIONS.map((item) => (
          <motion.div key={item.n} variants={entryVariants} className="group border-t border-border pt-7 transition-colors duration-300 hover:border-primary">
            <div className="flex items-baseline gap-5">
              <span className="text-xs tracking-[0.25em] text-primary">{item.n}</span>
              <h3 className="font-serif text-3xl font-medium text-foreground">{item.title}</h3>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:pl-11">{item.text}</p>
          </motion.div>
        ))}
      </EntryGroup>
    </section>
  );
}

const WHY_POINTS = [
  'Menus tailored to your taste, guest count, and budget',
  'Fresh preparation with thoughtful presentation',
  'Options for vegetarian, vegan, and allergy-friendly needs',
  'A calm, attentive team that handles setup and service',
];

function WhyDelixius() {
  return (
    <section id="why" className="scroll-mt-24 border-y border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-28 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-36">
        <EntryReveal>
          <img
            src="https://images.fillout.com/960629/7jii8daznn/generated-images/m5pseMFiWhvqiUfRyeEMVZ/img_teaNRxLkmRZpkZIi.jpg"
            alt="Plated gourmet course"
            className="aspect-[4/5] w-full object-cover"
          />
        </EntryReveal>

        <EntryReveal>
          <SectionLabel index="02" label="Why Delixius" />
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            The kind of catering guests remember.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Great food matters — but so does the feeling. We pair thoughtful menus with warm, organized service so your celebration flows beautifully.
          </p>
          <ul className="mt-10 border-t border-border">
            {WHY_POINTS.map((point) => (
              <li key={point} className="flex gap-5 border-b border-border py-4 text-sm leading-relaxed text-foreground sm:text-base">
                <span className="text-primary">—</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <a
            href="#menu"
            className="group mt-10 inline-flex items-center gap-3 border-b border-primary pb-1 text-xs font-medium uppercase tracking-[0.2em] text-primary"
          >
            See what we serve
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </EntryReveal>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-28 sm:px-8 sm:pb-36">
        <EntryGroup className="grid gap-4 sm:grid-cols-3">
          {[
            { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/8QYExEbGRXTHpyaxAtKXPH/img_xbp9AITX-LQh_e70.jpg', alt: 'Wedding dessert table' },
            { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/trGpo1R9EE4yYF7oFv8Aq9/img_F1O3SnslamFi0-S0.jpg', alt: 'Buffet station' },
            { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/5Qh1cXqZfMjKK3Tb9ZBsXB/img_y_yXSVh8heGp8HtG.jpg', alt: 'Canapés at cocktail hour' },
          ].map((image) => (
            <motion.img
              key={image.alt}
              variants={entryVariants}
              src={image.src}
              alt={image.alt}
              className="aspect-[4/3] w-full object-cover"
            />
          ))}
        </EntryGroup>
      </div>
    </section>
  );
}

function Menu() {
  const { data } = useSuspenseQuery(menuQuery);

  return (
    <section id="menu" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <EntryReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel index="03" label="Our menu" />
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-6xl">
            A taste of what we serve.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          A curated selection to inspire your event — tailored around your occasion and guests.
        </p>
      </EntryReveal>

      {data.length === 0 ? (
        <EntryReveal className="mt-16 border-t border-border pt-10">
          <p className="font-serif text-3xl font-medium">Your menu, your way.</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Our menu is being refreshed — tell us what you’d love and we’ll build a proposal around it.
          </p>
          <Button asChild className="mt-7 h-11 rounded-none bg-primary px-8 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90">
            <Link to="/order">Start your order</Link>
          </Button>
        </EntryReveal>
      ) : (
        <EntryGroup className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((p) => (
            <motion.article key={p.id} variants={entryVariants} className="group border-t border-border pt-6">
              {p.imageUrl && (
                <div className="mb-6 overflow-hidden">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-primary">{p.category}</p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl font-medium leading-tight text-foreground">{p.name}</h3>
                {p.price != null && (
                  <span className="shrink-0 text-sm font-medium text-foreground">
                    {p.price.toLocaleString('en-US')} EGP
                    <span className="ml-1 text-xs font-normal text-muted-foreground">{p.priceUnit.toLowerCase()}</span>
                  </span>
                )}
              </div>
              {p.description && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>}
            </motion.article>
          ))}
        </EntryGroup>
      )}

      <EntryReveal className="mt-16 flex justify-center">
        <Button asChild className="group h-12 rounded-none bg-primary px-10 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90">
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
  { n: '01', title: 'Tell us about your event', text: 'Share the date, guest count, and the dishes you love — it takes a few minutes.' },
  { n: '02', title: 'We craft your proposal', text: 'Our team reviews your request and returns with a tailored menu and clear next steps.' },
  { n: '03', title: 'Celebrate, stress-free', text: 'We handle the food, setup, and service so you can focus on your guests.' },
];

function Steps() {
  return (
    <section id="how" className="scroll-mt-24 bg-foreground py-28 text-background sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EntryReveal>
          <p className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[hsl(150_25%_78%)]">
            <span>04</span>
            <span className="h-px w-8 bg-white/40" />
            <span>How it works</span>
          </p>
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-6xl">
            Simple planning, beautiful results.
          </h2>
        </EntryReveal>

        <EntryGroup className="mt-16 grid gap-10 md:grid-cols-3 md:gap-12">
          {STEPS.map((step) => (
            <motion.div key={step.n} variants={entryVariants} className="border-t border-white/20 pt-7">
              <p className="font-script text-5xl text-white/35">{step.n}</p>
              <h3 className="mt-6 font-serif text-2xl font-medium text-white">{step.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">{step.text}</p>
            </motion.div>
          ))}
        </EntryGroup>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'How far in advance should I place my order?',
    a: 'The earlier the better — especially for weddings and large events. Share your date as soon as you can and we’ll confirm availability and next steps.',
  },
  {
    q: 'Can you accommodate dietary needs or allergies?',
    a: 'Yes. Let us know about allergies, vegetarian, vegan, or other preferences in your order, and we’ll tailor the menu accordingly.',
  },
  {
    q: 'Do you offer a custom menu and quote?',
    a: 'Absolutely. Every event is different. Once you submit your request, we’ll prepare a personal proposal based on your selections and guest count.',
  },
  {
    q: 'Do you handle setup and service?',
    a: 'We can support your event with setup and service so everything feels smooth and well-presented. Include your needs in the order form.',
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <EntryReveal>
          <SectionLabel index="05" label="FAQ" />
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            Answers before you order.
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
            A few quick details to help you plan with confidence. Still unsure? Send your request and we’ll guide you.
          </p>
          <Button asChild className="mt-9 h-11 rounded-none bg-primary px-8 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90">
            <Link to="/order">Start your order</Link>
          </Button>
        </EntryReveal>

        <EntryGroup className="border-t border-border">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={item.q} variants={entryVariants} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl font-medium leading-snug text-foreground sm:text-2xl">{item.q}</span>
                  <span className={cn('shrink-0 text-primary transition-transform duration-300', isOpen && 'rotate-180')}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.3, ease: entryEase }}
                    >
                      <p className="max-w-xl pb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.a}</p>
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
    <section className="border-t border-border px-5 py-28 sm:px-8 sm:py-36">
      <EntryReveal className="mx-auto max-w-4xl text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-primary">Let’s plan your event</p>
        <h2 className="mt-7 font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl">
          Make your day unforgettable.
        </h2>
        <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          Share a few details and we’ll come back with a thoughtful proposal — tailored to your occasion, your guests, and your taste.
        </p>
        <div className="mt-11">
          <Button asChild className="group h-12 rounded-none bg-primary px-10 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary/90">
            <Link to="/order">
              Start your order
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
        <p className="mt-7 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          A few minutes to submit · No commitment required
        </p>
      </EntryReveal>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background pb-24 sm:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 py-12 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex items-center gap-4">
          <img src={LOGO} alt="Delixius Catering" className="h-10 w-10 object-cover" />
          <div>
            <p className="font-serif text-xl font-medium tracking-wide text-foreground">Delixius Catering</p>
            <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-muted-foreground">Weddings &amp; events</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <a href="#menu" className="transition-colors hover:text-foreground">Menu</a>
          <a href="#how" className="transition-colors hover:text-foreground">How it works</a>
          <a href="#faq" className="transition-colors hover:text-foreground">FAQ</a>
          <Link to="/order" className="text-primary transition-opacity hover:opacity-70">Order now</Link>
        </div>
      </div>
      <div className="border-t border-border px-5 py-6 text-center text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:px-8">
        <p>© {new Date().getUTCFullYear()} Delixius Catering</p>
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
    <div
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-sm transition-all duration-300 sm:hidden',
        show ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
      )}
    >
      <div className={cn('mx-auto flex max-w-md items-center justify-between gap-4 px-5 py-3', show ? 'pointer-events-auto' : 'pointer-events-none')}>
        <span className="text-xs uppercase tracking-[0.16em] text-foreground">Ready to plan your event?</span>
        <Button asChild className="h-9 rounded-none bg-primary px-5 text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary/90">
          <Link to="/order">Order now</Link>
        </Button>
      </div>
    </div>
  );
}
