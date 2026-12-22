import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  Clock,
  Gem,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@project/components/ui/button';
import { cn } from '@project/components/lib/utils';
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

const ease = [0.22, 1, 0.36, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease },
} as const;

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  return (
    <motion.div {...reveal} className={cn('max-w-2xl', align === 'center' ? 'mx-auto text-center' : '')}>
      <p className={cn('text-xs font-semibold uppercase tracking-[0.3em]', light ? 'text-[hsl(150_25%_78%)]' : 'text-primary')}>
        {eyebrow}
      </p>
      <h2 className={cn('mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl', light ? 'text-white' : 'text-foreground')}>
        {title}
      </h2>
      {description && (
        <p className={cn('mt-5 text-base leading-relaxed sm:text-lg', light ? 'text-white/[0.72]' : 'text-muted-foreground')}>
          {description}
        </p>
      )}
    </motion.div>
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
        <Gallery />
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
    { href: '#how', label: 'How it works' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled ? 'border-b bg-background/[0.88] shadow-sm backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 sm:py-4">
        <a href="#" className="group flex items-center gap-3" aria-label="Delixius Catering home">
          <img
            src="https://images.fillout.com/orgid-960629/flowpublicid-7jii8daznn/widgetid-default/gbFPAAU5DyDCGPAS9ogDRh/pasted-image-1797904216857-xlnx6u59.png"
            alt="Delixius Catering"
            className={cn('rounded-xl object-cover shadow-md transition-all duration-300', scrolled ? 'h-11 w-11' : 'h-14 w-14 sm:h-16 sm:w-16')}
          />
          <span className={cn('hidden font-serif text-lg font-semibold tracking-wide transition-colors sm:block', scrolled ? 'text-foreground' : 'text-white')}>
            Delixius
          </span>
        </a>
        <nav className="flex items-center gap-2 sm:gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                'hidden rounded-full px-1 py-1 text-sm font-medium transition-colors duration-200 md:inline-flex',
                scrolled ? 'text-muted-foreground hover:text-foreground' : 'text-white/85 hover:text-white',
              )}
            >
              {l.label}
            </a>
          ))}
          <Button asChild size="sm" className="group rounded-full px-5 shadow-md">
            <Link to="/order">
              Plan your menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 0.72]);

  return (
    <section ref={ref} className="relative min-h-[94vh] w-full overflow-hidden bg-[hsl(176_35%_10%)]">
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.08]">
        <img
          src="https://images.fillout.com/960629/7jii8daznn/generated-images/aQ4U5YJgVsz5WY2jqWSAum/img_UlkSflA3liEIvyXe.jpg"
          alt="Candlelit wedding banquet table"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-[hsl(176_35%_10%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(176_35%_8%/0.92)] via-[hsl(176_35%_10%/0.55)] to-[hsl(176_35%_10%/0.15)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(176_35%_8%/0.7)] via-transparent to-[hsl(176_35%_8%/0.2)]" />

      <motion.div style={{ y: contentY }} className="relative mx-auto flex min-h-[94vh] max-w-7xl flex-col justify-center px-5 pb-20 pt-32 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/90 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(150_35%_72%)]" />
            Weddings · Engagements · Celebrations
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="font-serif text-4xl font-bold leading-[1.08] text-white sm:text-6xl lg:text-7xl"
          >
            Elegant catering for
            <span className="mt-1 block text-[hsl(90_25%_86%)]">moments that matter.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/[0.82] sm:text-lg"
          >
            From intimate gatherings to grand receptions, Delixius crafts refined menus, beautiful presentation, and seamless service — so you can be fully present.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button asChild size="lg" className="group rounded-full px-8 py-6 text-base shadow-lg shadow-black/20">
              <Link to="/order">
                Plan your menu
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/35 bg-white/5 px-8 py-6 text-base text-white backdrop-blur-sm hover:bg-white/[0.12] hover:text-white"
            >
              <a href="#menu">Explore the menu</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/75"
          >
            {['Tailored to your event', 'Fresh, made-to-order dishes', 'Careful setup & service'].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[hsl(150_30%_75%)]" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#trust"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-white/70 transition-colors hover:text-white sm:flex"
        aria-label="Scroll to content"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.35em]">Scroll</span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/35 p-1">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-white"
          />
        </span>
      </motion.a>
    </section>
  );
}

const TRUST_ITEMS = [
  { icon: UtensilsCrossed, title: 'Tailored menus', text: 'Built around your taste, guests, and occasion.' },
  { icon: ShieldCheck, title: 'Fresh & made to order', text: 'Prepared with care for quality you can feel.' },
  { icon: Sparkles, title: 'Beautiful presentation', text: 'Details styled to match the mood of your day.' },
  { icon: Clock, title: 'Personal proposal', text: 'We follow up with a clear plan for your event.' },
];

function TrustStrip() {
  return (
    <section id="trust" className="border-y bg-card/70">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-8 lg:py-12">
        {TRUST_ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease }}
              className="flex gap-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

const OCCASIONS = [
  { icon: Gem, title: 'Weddings', text: 'Plated dinners, lavish buffets and stunning cakes for your big day.' },
  { icon: Sparkles, title: 'Engagements', text: 'Graceful cocktail hours with canapés and refined sweets.' },
  { icon: CalendarHeart, title: 'Birthdays', text: 'Joyful spreads for every age, styled to your theme.' },
  { icon: ChefHat, title: 'Corporate & private', text: 'Polished service for galas, launches and gatherings.' },
];

function Occasions() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="What we cater"
        title="Every celebration, beautifully served"
        description="Whatever the occasion, we bring the food, the feel, and the calm behind the scenes."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {OCCASIONS.map(({ icon: Icon, title, text }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="group rounded-3xl border bg-card p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary ring-1 ring-primary/10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-6 font-serif text-2xl font-semibold text-foreground">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            <div className="mt-6 h-px w-10 bg-primary/20 transition-all duration-300 group-hover:w-16 group-hover:bg-primary/50" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

const WHY_POINTS = [
  'Menus tailored to your taste, guest count, and budget',
  'Fresh preparation with thoughtful presentation',
  'Options for vegetarian, vegan, and allergy-friendly needs',
  'A calm, full-service team that handles the details',
];

function WhyDelixius() {
  return (
    <section id="why" className="scroll-mt-24 bg-secondary/45 py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease }}
          className="relative"
        >
          <div className="absolute -left-4 -top-4 hidden h-24 w-24 rounded-3xl border border-primary/15 bg-primary/5 lg:block" />
          <img
            src="https://images.fillout.com/960629/7jii8daznn/generated-images/m5pseMFiWhvqiUfRyeEMVZ/img_teaNRxLkmRZpkZIi.jpg"
            alt="Plated gourmet course"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="absolute -bottom-6 -right-2 rounded-2xl border bg-card/95 px-6 py-5 shadow-xl backdrop-blur sm:-right-6"
          >
            <p className="font-script text-3xl text-primary">Made with care</p>
            <p className="mt-1 text-sm text-muted-foreground">From first bite to final detail.</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Why Delixius</p>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            The kind of catering guests remember
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Great food matters â€” but so does the feeling. We combine thoughtful menus with warm, organized service so your celebration flows beautifully.
          </p>
          <ul className="mt-8 space-y-4">
            {WHY_POINTS.map((point, i) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease }}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed text-foreground/85 sm:text-base">{point}</span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-10">
            <Button asChild variant="outline" className="group rounded-full px-6">
              <a href="#menu">
                See what we serve
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/8QYExEbGRXTHpyaxAtKXPH/img_xbp9AITX-LQh_e70.jpg', alt: 'Wedding dessert table', className: 'sm:row-span-2 sm:aspect-auto' },
    { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/trGpo1R9EE4yYF7oFv8Aq9/img_F1O3SnslamFi0-S0.jpg', alt: 'Buffet station', className: '' },
    { src: 'https://images.fillout.com/960629/7jii8daznn/generated-images/5Qh1cXqZfMjKK3Tb9ZBsXB/img_y_yXSVh8heGp8HtG.jpg', alt: 'CanapÃ©s at cocktail hour', className: '' },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
        <SectionHeading
          eyebrow="The Delixius experience"
          title="Crafted with care, presented with grace"
          description="Every dish is prepared fresh and served by an attentive team, so you and your guests can simply enjoy the celebration."
          align="left"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-wrap gap-3 lg:justify-end"
        >
          {['Tailored menus', 'Dietary-friendly options', 'Setup & clean-up'].map((tag) => (
            <span key={tag} className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm text-muted-foreground shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-12 grid gap-4 sm:grid-cols-2 sm:grid-rows-2"
      >
        {images.map((img, i) => (
          <motion.div
            key={img.alt}
            variants={fadeUp}
            className={cn('group relative overflow-hidden rounded-[1.75rem]', img.className, i === 0 ? 'min-h-[320px]' : 'aspect-[4/3]')}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(176_35%_10%/0.35)] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function Menu() {
  const { data } = useSuspenseQuery(menuQuery);
  return (
    <section id="menu" className="scroll-mt-24 bg-secondary/40 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our menu"
          title="A taste of what we serve"
          description="A curated selection to inspire your event â€” and we can tailor it to fit your vision."
        />

        {data.length === 0 ? (
          <motion.div {...reveal} className="mx-auto mt-12 max-w-xl rounded-3xl border bg-card p-10 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UtensilsCrossed className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-semibold">Your menu, your way</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Our menu is being refreshed â€” tell us what youâ€™d love and weâ€™ll build a proposal around it.
            </p>
            <Button asChild className="mt-6 rounded-full px-6">
              <Link to="/order">Start your order</Link>
            </Button>
          </motion.div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {data.map((p) => (
              <motion.article
                key={p.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group overflow-hidden rounded-3xl border bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                {p.imageUrl ? (
                  <div className="relative overflow-hidden">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-accent/60 text-primary/40">
                    <UtensilsCrossed className="h-10 w-10" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">{p.category}</p>
                      <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-foreground">{p.name}</h3>
                    </div>
                    {p.price != null && (
                      <div className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-right">
                        <span className="text-sm font-semibold text-foreground">{p.price.toLocaleString('en-US')} EGP</span>
                        <span className="ml-1 text-xs text-muted-foreground">{p.priceUnit.toLowerCase()}</span>
                      </div>
                    )}
                  </div>
                  {p.description && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>}
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}

        <motion.div {...reveal} className="mt-12 flex justify-center">
          <Button asChild size="lg" className="group rounded-full px-8">
            <Link to="/order">
              Build your menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: 'Tell us about your event',
    text: 'Share the date, guest count, and the dishes you love â€” it only takes a few minutes.',
    icon: MessageCircle,
  },
  {
    title: 'We craft your proposal',
    text: 'Our team reviews your request and comes back with a tailored menu and clear next steps.',
    icon: ChefHat,
  },
  {
    title: 'Celebrate, stress-free',
    text: 'We handle the food, setup, and service so you can focus on the people who matter.',
    icon: Sparkles,
  },
];

function Steps() {
  return (
    <section id="how" className="scroll-mt-24 bg-foreground py-24 text-background sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Simple planning, beautiful results"
          description="A smooth process from your first idea to a table your guests will love."
          light
        />

        <div className="relative mt-16 grid gap-8 md:grid-cols-3 md:gap-6">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-white/10 md:block" />
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: i * 0.12, ease }}
                className="relative"
              >
                <div className="relative z-10 flex items-center gap-4 md:flex-col md:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[hsl(90_25%_86%)] backdrop-blur-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-script text-4xl text-white/25 md:absolute md:-top-2 md:right-4 md:text-5xl">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/[0.68] sm:text-base">{step.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'How far in advance should I place my order?',
    a: 'The earlier the better â€” especially for weddings and large events. Share your date as soon as you can and weâ€™ll confirm availability and next steps.',
  },
  {
    q: 'Can you accommodate dietary needs or allergies?',
    a: 'Yes. Let us know about allergies, vegetarian, vegan, or other preferences in your order, and weâ€™ll tailor the menu accordingly.',
  },
  {
    q: 'Do you offer a custom menu and quote?',
    a: 'Absolutely. Every event is different. Once you submit your request, weâ€™ll prepare a personal proposal based on your selections and guest count.',
  },
  {
    q: 'Do you handle setup and service?',
    a: 'We can support your event with professional setup and service so everything feels smooth and well-presented. Include your needs in the order form.',
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Answers before you order"
            description="A few quick details to help you plan with confidence. Still unsure? Send your request and weâ€™ll guide you."
            align="left"
          />
          <motion.div {...reveal} className="mt-8 rounded-3xl border bg-secondary/40 p-6">
            <p className="font-serif text-xl font-semibold text-foreground">Ready when you are</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Tell us what youâ€™re planning â€” weâ€™ll take it from there with a menu that fits.
            </p>
            <Button asChild className="mt-5 rounded-full px-6">
              <Link to="/order">Start your order</Link>
            </Button>
          </motion.div>
        </div>

        <div className="space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className={cn('overflow-hidden rounded-2xl border bg-card transition-shadow duration-300', isOpen ? 'shadow-md' : 'shadow-sm')}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg font-semibold leading-snug text-foreground sm:text-xl">{item.q}</span>
                  <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform duration-300', isOpen && 'rotate-180')}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease }}
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactBand() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(var(--accent))_0%,_transparent_65%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-border" />
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border bg-card px-6 py-12 shadow-xl sm:px-12 sm:py-16">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/5 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary/5 blur-2xl" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
          className="relative mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Letâ€™s plan your event</p>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-5xl">
            Make your day unforgettable
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Share a few details and weâ€™ll come back with a thoughtful proposal â€” tailored to your occasion, your guests, and your taste.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="group rounded-full px-10 py-6 text-base shadow-lg">
              <Link to="/order">
                Start your order
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <a
              href="#faq"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <PhoneCall className="h-4 w-4" />
              Have a question? Read the FAQ
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Takes just a few minutes</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> No commitment to submit</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t bg-background pb-28 sm:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex items-center gap-4">
          <img
            src="https://images.fillout.com/orgid-960629/flowpublicid-7jii8daznn/widgetid-default/gbFPAAU5DyDCGPAS9ogDRh/pasted-image-1797904216857-xlnx6u59.png"
            alt="Delixius Catering"
            className="h-14 w-14 rounded-xl object-cover shadow-sm"
          />
          <div>
            <p className="font-serif text-xl font-semibold text-foreground">Delixius Catering</p>
            <p className="mt-1 text-sm text-muted-foreground">Elegant catering for weddings &amp; events</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <a href="#menu" className="transition-colors hover:text-foreground">Menu</a>
          <a href="#how" className="transition-colors hover:text-foreground">How it works</a>
          <a href="#faq" className="transition-colors hover:text-foreground">FAQ</a>
          <Link to="/order" className="font-medium text-primary transition-colors hover:text-primary/80">Order now</Link>
        </div>
      </div>
      <div className="border-t px-5 py-5 text-center text-xs text-muted-foreground sm:px-8">
        <p>Â© {new Date().getUTCFullYear()} Delixius Catering. Crafted for memorable celebrations.</p>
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
        'pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-4 transition-all duration-300 sm:hidden',
        show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
      )}
    >
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-3 rounded-2xl border bg-background/[0.94] p-2 shadow-2xl backdrop-blur-xl">
        <div className="min-w-0 flex-1 pl-2">
          <p className="truncate text-sm font-semibold text-foreground">Ready to plan your event?</p>
          <p className="truncate text-xs text-muted-foreground">Get a personal menu proposal</p>
        </div>
        <Button asChild className="shrink-0 rounded-xl px-5">
          <Link to="/order">Order now</Link>
        </Button>
      </div>
    </div>
  );
}

