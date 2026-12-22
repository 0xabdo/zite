import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { CalendarHeart, ChefHat, Gem, Sparkles } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { listMenu } from '../lib/menu.functions';
import { Reviews } from '../components/Reviews';

const menuQuery = queryOptions({ queryKey: ['products', 'menu'], queryFn: () => listMenu() });

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Delixius Catering — Elegant Catering for Weddings & Events' },
    { name: 'description', content: 'Refined catering for weddings, engagements, birthdays and private events. Request your menu in minutes.' },
  ] }),
  loader: ({ context }) => context.queryClient.query(menuQuery),
  component: Home,
});

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7 } };

function Home() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      <Hero />
      <Occasions />
      <Gallery />
      <Menu />
      <Steps />
      <Reviews />
      <FinalCta />
      <footer className="border-t py-10 text-center text-sm text-muted-foreground">
        <img src="https://images.fillout.com/orgid-960629/flowpublicid-7jii8daznn/widgetid-default/gbFPAAU5DyDCGPAS9ogDRh/pasted-image-1797904216857-xlnx6u59.png" alt="Delixius Catering" className="mx-auto h-24 w-24 rounded-xl object-cover" />
        <p className="mt-1">Elegant catering for weddings & events · © {new Date().getUTCFullYear()}</p>
      </footer>
    </div>
  );
}

function SiteNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <img src="https://images.fillout.com/orgid-960629/flowpublicid-7jii8daznn/widgetid-default/gbFPAAU5DyDCGPAS9ogDRh/pasted-image-1797904216857-xlnx6u59.png" alt="Delixius Catering" className="h-14 w-14 rounded-lg object-cover shadow-md sm:h-16 sm:w-16" />
        <nav className="flex items-center gap-5 text-sm text-white/90">
          <a href="#menu" className="hidden hover:text-white sm:inline">Menu</a>
          <a href="#how" className="hidden hover:text-white sm:inline">How it works</a>
          <a href="#reviews" className="hidden hover:text-white md:inline">Moments</a>
          <Button asChild size="sm" className="rounded-full"><Link to="/order">Order now</Link></Button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden">
      <img src="https://images.fillout.com/960629/7jii8daznn/generated-images/aQ4U5YJgVsz5WY2jqWSAum/img_UlkSflA3liEIvyXe.jpg" alt="Candlelit wedding banquet table" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(176_35%_10%/0.85)] via-[hsl(176_35%_12%/0.5)] to-transparent" />
      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">Weddings · Engagements · Celebrations</p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-white sm:text-6xl">Elegant catering for the moments you'll remember forever</h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">From intimate dinners to grand wedding receptions, Delixius Catering crafts refined menus, beautiful presentation and seamless service.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-8"><Link to="/order">Plan your menu</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/60 bg-transparent px-8 text-white hover:bg-white/10 hover:text-white"><a href="#menu">View our menu</a></Button>
          </div>
        </motion.div>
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
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <motion.div {...fade} className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">What we cater</p>
        <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Every celebration, beautifully served</h2>
      </motion.div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {OCCASIONS.map(({ icon: Icon, title, text }, i) => (
          <motion.div key={title} {...fade} transition={{ duration: 0.6, delay: i * 0.1 }} className="rounded-2xl border bg-card p-7 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary"><Icon className="h-5 w-5" /></div>
            <h3 className="mt-5 font-serif text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="bg-secondary/60 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <motion.div {...fade}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">The Delixius Catering experience</p>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Crafted with care, presented with grace</h2>
          <p className="mt-5 text-muted-foreground">Every dish is prepared fresh by our chefs and served by an attentive team, so you and your guests can simply enjoy the celebration.</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li>✦ Menus tailored to your taste and budget</li>
            <li>✦ Vegetarian, vegan and allergy-friendly options</li>
            <li>✦ Elegant setup, service staff and clean-up</li>
          </ul>
        </motion.div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.fillout.com/960629/7jii8daznn/generated-images/m5pseMFiWhvqiUfRyeEMVZ/img_teaNRxLkmRZpkZIi.jpg" alt="Plated gourmet course" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md" />
          <img src="https://images.fillout.com/960629/7jii8daznn/generated-images/8QYExEbGRXTHpyaxAtKXPH/img_xbp9AITX-LQh_e70.jpg" alt="Wedding dessert table" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md" />
          <img src="https://images.fillout.com/960629/7jii8daznn/generated-images/trGpo1R9EE4yYF7oFv8Aq9/img_F1O3SnslamFi0-S0.jpg" alt="Buffet station" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md" />
          <img src="https://images.fillout.com/960629/7jii8daznn/generated-images/5Qh1cXqZfMjKK3Tb9ZBsXB/img_y_yXSVh8heGp8HtG.jpg" alt="Canapés at cocktail hour" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md" />
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const { data } = useSuspenseQuery(menuQuery);
  return (
    <section id="menu" className="mx-auto max-w-7xl scroll-mt-10 px-5 py-24 sm:px-8">
      <motion.div {...fade} className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Our menu</p>
        <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">A taste of what we serve</h2>
      </motion.div>
      {data.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">Our menu is being updated — tell us what you'd love in your order.</p>
      ) : (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map(p => (
            <motion.article key={p.id} {...fade} className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="aspect-[4/3] w-full object-cover" />}
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{p.category}</p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <h3 className="min-w-0 font-serif text-xl font-semibold">{p.name}</h3>
                  {p.price != null && <span className="shrink-0 text-sm font-semibold">{p.price.toLocaleString('en-US')} EGP<span className="font-normal text-muted-foreground"> {p.priceUnit.toLowerCase()}</span></span>}
                </div>
                {p.description && <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>}
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}

const STEPS = [
  ['Tell us about your event', 'Share the date, guests and the dishes you love — it takes about 3 minutes.'],
  ['We design your menu', 'Our team contacts you within 1 business day with a tailored proposal and quote.'],
  ['Celebrate', 'We arrive, set up beautifully, serve your guests and handle the clean-up.'],
];

function Steps() {
  return (
    <section id="how" className="scroll-mt-10 bg-foreground py-24 text-background">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-center font-serif text-3xl font-bold sm:text-4xl">How it works</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <motion.div key={t} {...fade} transition={{ duration: 0.6, delay: i * 0.12 }} className="text-center">
              <div className="mx-auto text-5xl font-script text-primary-foreground/60">0{i + 1}</div>
              <h3 className="mt-4 font-serif text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-background/70">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
      <motion.div {...fade}>
        <h2 className="font-serif text-3xl font-bold sm:text-5xl">Let's make your day unforgettable</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Request your catering today and receive a personal proposal from our team.</p>
        <Button asChild size="lg" className="mt-8 rounded-full px-10"><Link to="/order">Start your order</Link></Button>
      </motion.div>
    </section>
  );
}
