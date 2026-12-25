import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Clock3, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@project/components/ui/button';
import { cn } from '@project/components/lib/utils';
import { EntryGroup, EntryReveal, entryEase, entryVariants } from '../components/EntryMotion';
import { EntrySequence } from '../components/EntrySequence';
import { GALLERY_IMAGES, HERO_IMG, LOGO, PLATED_IMG } from '../lib/media';
import { listMenu } from '../lib/menu.functions';
import { Reviews } from '../components/Reviews';

const menuQuery = queryOptions({ queryKey: ['products', 'menu'], queryFn: () => listMenu() });

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Delixius Catering — Refined Catering for Weddings & Celebrations' },
      { name: 'description', content: 'Elegant catering for weddings, engagements, birthdays and private events. Request a tailored menu in minutes.' },
    ],
  }),
  loader: ({ context }) => context.queryClient.query(menuQuery),
  component: Home,
});

function Script({ children, light }: { children: string; light?: boolean }) {
  return (
    <p className={cn('font-script text-4xl leading-none sm:text-5xl', light ? 'text-[hsl(40_45%_80%)]' : 'text-primary/80')}>
      {children}
    </p>
  );
}

function Home() {
  return (
    <div id="top" className="bg-[hsl(42_24%_90%)] text-foreground">
      <SiteNav />
      <EntrySequence />
      <div className="relative z-10 -mt-8 rounded-t-[2.25rem] bg-[hsl(42_24%_90%)] px-2 pb-2 pt-2 sm:rounded-t-[3rem] sm:px-4 sm:pb-4 sm:pt-4 lg:px-6 lg:pb-6">
        <div className="overflow-hidden rounded-[1.85rem] border border-border/70 bg-background sm:rounded-[2.5rem]">
          <main>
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
        </div>
      </div>
      <MobileStickyCta />
    </div>
  );
}

function SiteNav() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => {
      const anchor = document.getElementById('trust');
      setShow(!!anchor && anchor.getBoundingClientRect().top < window.innerHeight + 160);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  const links = [
    { href: '#menu', label: 'Menu' },
    { href: '#why', label: 'Why us' },
    { href: '#how', label: 'Process' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all duration-500 sm:px-5 sm:pt-4',
        show ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-4 opacity-0',
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border border-border/70 bg-background/85 pl-2 pr-2 shadow-[0_20px_50px_-32px_rgba(20,45,43,0.4)] backdrop-blur-xl sm:h-16 sm:pl-3 sm:pr-3">
        <a href="#top" className="flex items-center gap-3" aria-label="Delixius Catering — back to top">
          <img
            src={LOGO}
            alt="Delixius Catering"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-border/70 sm:h-11 sm:w-11"
          />
          <span className="leading-none">
            <span className="block font-serif text-xl font-semibold tracking-wide text-foreground sm:text-2xl">Delixius</span>
            <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:block">Catering</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link
          to="/order"
          className="group inline-flex h-10 items-center gap-2 rounded-full border border-primary/30 bg-background/60 px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:px-5 sm:text-[11px]"
        >
          Plan your event
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </header>
  );
}

const TRUST = [
  { icon: Sparkles, title: 'Tailored for your event', text: 'Menus shaped around your occasion, guests, and taste.' },
  { icon: Leaf, title: 'Fresh & thoughtful', text: 'Quality ingredients prepared and presented with real care.' },
  { icon: ShieldCheck, title: 'Reliable start to finish', text: 'Clear planning and calm, organized service.' },
  { icon: Clock3, title: 'A personal proposal', text: 'A clear next step after you share your request.' },
];

function TrustStrip() {
  return (
    <section id="trust" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8 sm:py-7">
        <EntryGroup className="grid gap-px overflow-hidden rounded-[1.5rem] border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={entryVariants}
                className="flex items-start gap-4 bg-background px-5 py-6 sm:px-6 sm:py-7"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-secondary/50 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55">0{index + 1}</p>
                  <p className="mt-1.5 font-serif text-xl font-medium leading-tight text-foreground sm:text-2xl">{item.title}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{item.text}</p>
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
  {
    n: '01',
    title: 'Weddings',
    text: 'Elegant receptions, plated dinners, and dessert tables styled with care.',
    img: HERO_IMG,
    alt: 'A candlelit wedding reception table set for dinner',
  },
  {
    n: '02',
    title: 'Engagements',
    text: 'Refined canapés and warm hospitality for intimate celebrations.',
    img: GALLERY_IMAGES[0].src,
    alt: GALLERY_IMAGES[0].alt,
  },
  {
    n: '03',
    title: 'Birthdays',
    text: 'A joyful spread styled to match the mood of the day.',
    img: GALLERY_IMAGES[2].src,
    alt: GALLERY_IMAGES[2].alt,
  },
  {
    n: '04',
    title: 'Corporate & private',
    text: 'Polished catering for launches, gatherings, and special nights.',
    img: GALLERY_IMAGES[1].src,
    alt: GALLERY_IMAGES[1].alt,
  },
];

function Occasions() {
  return (
    <section id="occasions" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <EntryReveal className="mx-auto max-w-3xl text-center">
        <Script>Every occasion</Script>
        <h2 className="mt-2 font-serif text-4xl font-medium leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          A table for the moments that matter.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          From grand weddings to intimate dinners, we bring the food, the atmosphere, and the calm behind the scenes.
        </p>
      </EntryReveal>

      <EntryGroup className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 lg:grid-cols-4 lg:gap-x-6">
        {OCCASIONS.map((item) => (
          <motion.article key={item.title} variants={entryVariants} className="group">
            <div className="relative overflow-hidden rounded-t-full rounded-b-[1.5rem] border border-border/70 bg-muted sm:rounded-b-[1.75rem]">
              <img
                src={item.img}
                alt={item.alt}
                className="h-[250px] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06] sm:h-[340px] lg:h-[420px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(176_35%_8%/0.84)] via-[hsl(176_35%_8%/0.12)] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-center sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/65">{item.n}</p>
                <h3 className="mt-1 font-serif text-2xl font-medium leading-tight text-white sm:text-3xl">{item.title}</h3>
              </div>
            </div>
            <p className="mx-auto mt-4 max-w-[15rem] text-center text-[13px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-sm">
              {item.text}
            </p>
          </motion.article>
        ))}
      </EntryGroup>
    </section>
  );
}

const WHY_POINTS = [
  { title: 'Tailored to you', text: 'Menus shaped around your occasion, taste, and guest count.' },
  { title: 'Made fresh', text: 'Quality ingredients prepared and presented with care.' },
  { title: 'Dietary-friendly', text: 'Vegetarian, vegan, and allergy-aware options on request.' },
  { title: 'Calm service', text: 'We handle setup, timing, and the details so you can be present.' },
];

function WhyDelixius() {
  return (
    <section id="why" className="scroll-mt-24 border-y border-border/70 bg-[hsl(90_20%_93%)]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-20">
          <EntryReveal className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-border/70 bg-muted sm:rounded-[2.5rem]">
              <img
                src={PLATED_IMG}
                alt="A plated Delixius dish, finished with care"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden w-40 overflow-hidden rounded-[1.4rem] border-[6px] border-[hsl(90_20%_93%)] bg-muted shadow-[0_30px_60px_-30px_rgba(20,45,43,0.45)] sm:block lg:-right-6 lg:w-48">
              <img
                src={GALLERY_IMAGES[2].src}
                alt={GALLERY_IMAGES[2].alt}
                className="aspect-square h-full w-full object-cover"
              />
            </div>
            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[hsl(176_35%_10%/0.5)] px-4 py-2 backdrop-blur-sm sm:left-7 sm:top-7">
              <Sparkles className="h-3.5 w-3.5 text-[hsl(40_45%_82%)]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/85">Crafted with care</span>
            </div>
          </EntryReveal>

          <div>
            <EntryReveal>
              <Script>About Delixius</Script>
              <h2 className="mt-2 font-serif text-4xl font-medium leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
                Food people love. Service you can trust.
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                Great catering should feel effortless. We pair thoughtful menus with warm, organized service so your
                celebration flows beautifully from the first welcome to the last bite.
              </p>
            </EntryReveal>

            <EntryGroup className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {WHY_POINTS.map((point, index) => (
                <motion.div key={point.title} variants={entryVariants} className="border-t border-border/80 pt-4">
                  <p className="font-serif text-lg font-medium text-primary">
                    0{index + 1} <span className="ml-1 text-foreground">{point.title}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                </motion.div>
              ))}
            </EntryGroup>

            <EntryReveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#menu" className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                <span className="border-b border-primary/40 pb-1 transition-colors group-hover:border-primary">Discover the menu</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <Link
                to="/order"
                className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-primary"
              >
                Plan your event
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </EntryReveal>
          </div>
        </div>

        <EntryGroup className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-3">
          {[
            { src: GALLERY_IMAGES[1].src, alt: GALLERY_IMAGES[1].alt },
            { src: GALLERY_IMAGES[0].src, alt: GALLERY_IMAGES[0].alt },
            { src: HERO_IMG, alt: 'A beautifully set Delixius table' },
          ].map((image) => (
            <motion.figure
              key={image.src}
              variants={entryVariants}
              className="group overflow-hidden rounded-[1.5rem] border border-border/70 bg-muted"
            >
              <div className="overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 bg-background/70 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                <span>{image.alt}</span>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
              </figcaption>
            </motion.figure>
          ))}
        </EntryGroup>
      </div>
    </section>
  );
}

function Menu() {
  const { data } = useSuspenseQuery(menuQuery);

  return (
    <section id="menu" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <EntryReveal className="mx-auto max-w-3xl text-center">
        <Script>From our kitchen</Script>
        <h2 className="mt-2 font-serif text-4xl font-medium leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          A taste of what we serve.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          A curated selection to inspire your event. Every menu can be tailored to your occasion, taste, and guests.
        </p>
      </EntryReveal>

      {data.length === 0 ? (
        <EntryReveal className="mx-auto mt-12 max-w-2xl rounded-[2rem] border border-border/70 bg-card px-6 py-12 text-center sm:mt-16 sm:px-10">
          <Sparkles className="mx-auto h-5 w-5 text-primary" />
          <p className="mt-5 font-serif text-3xl font-medium">Your menu, your way.</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Our menu is being refreshed — tell us what you’d love and we’ll build a proposal around it.
          </p>
          <Button
            asChild
            className="mt-7 h-11 rounded-full bg-primary px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90"
          >
            <Link to="/order">Start your order</Link>
          </Button>
        </EntryReveal>
      ) : (
        <EntryGroup className="mt-12 grid gap-x-7 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((product) => (
            <motion.article key={product.id} variants={entryVariants} className="group">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-muted">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-secondary/60 text-primary/60">
                    <Sparkles className="h-7 w-7" />
                  </div>
                )}
                <span className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/15" />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/75">{product.category}</p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium leading-tight text-foreground sm:text-[1.7rem]">
                    {product.name}
                  </h3>
                </div>
                {product.price != null && (
                  <p className="shrink-0 rounded-full border border-border/80 bg-card px-3.5 py-1.5 font-serif text-lg font-medium text-foreground">
                    {product.price.toLocaleString('en-US')}{' '}
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">EGP</span>
                  </p>
                )}
              </div>
              {product.description && (
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              )}
            </motion.article>
          ))}
        </EntryGroup>
      )}

      <EntryReveal className="mt-14 flex flex-col items-center gap-3 text-center">
        <Button
          asChild
          className="group h-12 rounded-full bg-primary px-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary/90"
        >
          <Link to="/order">
            Build your menu
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Button>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Takes a few minutes · Personal proposal
        </p>
      </EntryReveal>
    </section>
  );
}

const STEPS = [
  { n: '01', title: 'Share your vision', text: 'Tell us about your date, guest count, and the food you love. It takes just a few minutes.' },
  { n: '02', title: 'Receive your proposal', text: 'We review your request and come back with a tailored menu and clear next steps.' },
  { n: '03', title: 'Enjoy the celebration', text: 'We handle the food, setup, and service — you focus on your guests.' },
];

function Steps() {
  return (
    <section id="how" className="scroll-mt-24 px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-[hsl(176_38%_11%)] px-6 py-20 text-white sm:rounded-[2.5rem] sm:px-12 sm:py-24 lg:px-16 lg:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,hsl(40_60%_65%/0.22),transparent_68%)] blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,hsl(175_40%_35%/0.5),transparent_68%)] blur-2xl" />
        <div className="relative">
          <EntryReveal className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
            <div>
              <Script light>How it works</Script>
              <h2 className="mt-2 font-serif text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem]">
                Simple planning. Beautiful results.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-white/65 sm:text-base lg:justify-self-end">
              Three calm steps between your idea and a table your guests will remember.
            </p>
          </EntryReveal>

          <EntryGroup className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
            {STEPS.map((step) => (
              <motion.div key={step.n} variants={entryVariants} className="border-t border-white/15 pt-7">
                <p className="font-script text-5xl leading-none text-[hsl(40_45%_80%)]">{step.n}</p>
                <h3 className="mt-6 font-serif text-3xl font-medium text-white">{step.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/62">{step.text}</p>
              </motion.div>
            ))}
          </EntryGroup>

          <EntryReveal className="mt-12">
            <Link
              to="/order"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[hsl(40_40%_96%)] px-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-[hsl(176_35%_13%)] transition-colors hover:bg-white"
            >
              Start your order
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </EntryReveal>
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  { q: 'How far in advance should I place my order?', a: 'The earlier the better — especially for weddings and large events. Share your date as soon as you can and we’ll confirm availability and next steps.' },
  { q: 'Can you accommodate dietary needs or allergies?', a: 'Yes. Let us know about allergies, vegetarian, vegan, or other preferences in your order, and we’ll tailor the menu accordingly.' },
  { q: 'Do you offer a custom menu and quote?', a: 'Absolutely. Every event is different. Once you submit your request, we’ll prepare a personal proposal based on your selections and guest count.' },
  { q: 'Do you handle setup and service?', a: 'We can support your event with setup and service so everything feels smooth and well-presented. Include your needs in the order form.' },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-t border-border/70 bg-card/60">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:py-32">
        <EntryReveal>
          <Script>Good to know</Script>
          <h2 className="mt-2 font-serif text-4xl font-medium leading-[1.04] tracking-[-0.03em] sm:text-5xl">
            Answers before you order.
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            A few quick details to help you plan with confidence. Still unsure? Send your request and we’ll guide you.
          </p>
          <div className="mt-9 border-t border-border/80 pt-7">
            <p className="font-serif text-2xl font-medium text-foreground">Still have a question?</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Tell us what you’re planning — we’ll take it from there.
            </p>
            <Button
              asChild
              className="mt-5 h-11 rounded-full bg-primary px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90"
            >
              <Link to="/order">Start your order</Link>
            </Button>
          </div>
        </EntryReveal>

        <EntryGroup className="border-t border-border/80">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <motion.div key={item.q} variants={entryVariants} className="border-b border-border/80">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-start gap-4 py-6 text-left sm:gap-6"
                  aria-expanded={isOpen}
                >
                  <span className="mt-1.5 font-serif text-sm text-primary/60">0{index + 1}</span>
                  <span className="flex-1 font-serif text-xl font-medium leading-snug text-foreground sm:text-2xl">{item.q}</span>
                  <span
                    className={cn(
                      'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary transition-transform duration-300',
                      isOpen && 'rotate-180 border-primary/40',
                    )}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: entryEase }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-7 pl-8 pr-8 text-sm leading-relaxed text-muted-foreground sm:pl-11 sm:text-[15px]">
                        {item.a}
                      </p>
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
    <section className="border-t border-border/70 px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <EntryReveal className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-border/70 bg-card px-6 py-16 text-center sm:rounded-[3rem] sm:px-12 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-40 w-72 rounded-full bg-[radial-gradient(ellipse,hsl(38_55%_75%/0.28),transparent_70%)] blur-2xl" />
        <div className="relative">
          <Script>Shall we?</Script>
          <h2 className="mx-auto mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.03] tracking-[-0.03em] sm:text-5xl lg:text-[3.8rem]">
            Your next celebration deserves something special.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Share a few details and we’ll come back with a thoughtful proposal — tailored to your occasion, your guests, and your taste.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Button
              asChild
              className="group h-12 rounded-full bg-primary px-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary/90"
            >
              <Link to="/order">
                Start your order
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Takes a few minutes · No commitment
            </p>
          </div>
        </div>
      </EntryReveal>
    </section>
  );
}

function SiteFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="border-t border-border/70 bg-background pb-20 sm:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:gap-12">
          <div>
            <a href="#top" className="inline-flex items-center gap-3">
              <img
                src={LOGO}
                alt="Delixius Catering"
                className="h-12 w-12 rounded-full object-cover ring-1 ring-border/70"
              />
              <span>
                <span className="block font-serif text-2xl font-semibold tracking-wide text-foreground">Delixius</span>
                <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.28em] text-muted-foreground">Catering</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Elegant catering for weddings, engagements, and the celebrations in between.
            </p>
            <p className="mt-5 font-script text-3xl text-primary/75">Made with care.</p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-primary/70">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {[
                { label: 'Our menu', href: '#menu' },
                { label: 'Why Delixius', href: '#why' },
                { label: 'How it works', href: '#how' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Reviews', href: '#reviews' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-primary/70">Occasions</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {['Weddings', 'Engagements', 'Birthdays', 'Corporate & private'].map((label) => (
                <li key={label}>
                  <a href="#occasions" className="transition-colors hover:text-foreground">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-primary/70">Begin</p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Share your date and vision — we’ll shape the menu around it.
            </p>
            <Button
              asChild
              className="group mt-5 h-11 rounded-full bg-primary px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90"
            >
              <Link to="/order">
                Plan your menu
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:flex-row sm:px-8">
          <p>© {year} Delixius Catering</p>
          <p>Crafted for memorable celebrations</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
            Back to top
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function MobileStickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => {
      const anchor = document.getElementById('trust');
      setShow(!!anchor && anchor.getBoundingClientRect().top < window.innerHeight - 90);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-50 px-3 pb-3 transition-all duration-300 sm:hidden',
        show ? 'pointer-events-auto visible translate-y-0 opacity-100' : 'pointer-events-none invisible translate-y-full opacity-0',
      )}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-4 rounded-full border border-border/70 bg-background/92 py-2 pl-5 pr-2 shadow-[0_20px_50px_-20px_rgba(20,45,43,0.35)] backdrop-blur-xl">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">Plan your event</p>
          <p className="text-[11px] text-muted-foreground">Get a personal proposal</p>
        </div>
        <Button
          asChild
          className="h-10 shrink-0 rounded-full bg-primary px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary/90"
        >
          <Link to="/order">Order now</Link>
        </Button>
      </div>
    </div>
  );
}
