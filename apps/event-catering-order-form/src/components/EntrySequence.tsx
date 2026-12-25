import { Link } from '@tanstack/react-router';
import { motion, type MotionValue, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@project/components/ui/button';
import { cn } from '@project/components/lib/utils';
import { GALLERY_IMAGES, HERO_IMG, LOGO, PLATED_IMG } from '../lib/media';

/** Scroll progress at which the table scene settles and the hero CTA becomes usable. */
const TABLE_AT = 0.84;

type NumberSteps = [number, number, number, number];
type StringSteps = [string, string, string, string];

function Beat({
  progress,
  range,
  index,
  title,
  text,
}: {
  progress: MotionValue<number>;
  range: NumberSteps;
  index: string;
  title: string;
  text: string;
}) {
  const [a, b, c, d] = range;
  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, 0]);
  const y = useTransform(progress, [a, b, c, d], [32, 0, 0, -32]);
  const scale = useTransform(progress, [a, b], [0.96, 1]);

  return (
    <div className="entry-layer pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6">
      <motion.div style={{ opacity, y, scale }} className="max-w-2xl text-center text-white">
        <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[hsl(40_45%_82%)]">
          {index}
        </p>
        <p className="mt-5 font-serif text-[clamp(2.1rem,5.5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em]">
          {title}
        </p>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/72 sm:text-base">
          {text}
        </p>
      </motion.div>
    </div>
  );
}

function FloatingDish({
  progress,
  src,
  shape,
  range,
  x,
  y,
  rotate,
  scale,
  className,
}: {
  progress: MotionValue<number>;
  src: string;
  shape: 'circle' | 'arch';
  range: NumberSteps;
  x: StringSteps;
  y: StringSteps;
  rotate: NumberSteps;
  scale: NumberSteps;
  className?: string;
}) {
  const xMv = useTransform(progress, range, x);
  const yMv = useTransform(progress, range, y);
  const rotateMv = useTransform(progress, range, rotate);
  const scaleMv = useTransform(progress, range, scale);
  const opacity = useTransform(
    progress,
    [range[0], range[0] + 0.05, range[3] - 0.08, range[3]],
    [0, 1, 1, 0],
  );

  return (
    <div className="entry-layer pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
      <motion.div
        style={{ x: xMv, y: yMv, rotate: rotateMv, scale: scaleMv, opacity }}
        className={cn('will-change-transform', className)}
      >
        <div
          className={cn(
            'overflow-hidden border-[6px] border-[hsl(40_45%_96%)] bg-muted shadow-[0_40px_80px_-30px_rgba(4,14,13,0.78)]',
            shape === 'circle' ? 'rounded-full' : 'rounded-t-full rounded-b-[1.5rem]',
          )}
        >
          <img
            src={src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="aspect-square h-full w-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Cinematic scroll entry: an invitation on cream doors parts to a candlelit
 * reception, dishes drift past as the camera nears the table, and the hero CTA
 * settles over the table image at the end of the sequence.
 *
 * SSR-safe: no element type or markup branches on reduced motion. CSS in
 * index.css collapses the sequence and hides decorative layers when motion is
 * reduced.
 */
export function EntrySequence() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const [atTable, setAtTable] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(true);

  useEffect(() => {
    const update = (value: number) => {
      setAtTable(value >= TABLE_AT);
      setInviteOpen(value < 0.11);
    };
    update(scrollYProgress.get());
    return scrollYProgress.on('change', update);
  }, [scrollYProgress]);

  // Invitation + doors
  const inviteOpacity = useTransform(scrollYProgress, [0, 0.05, 0.1], [1, 1, 0]);
  const inviteY = useTransform(scrollYProgress, [0, 0.1], [0, -26]);
  const inviteScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.96]);
  const doorLeftX = useTransform(scrollYProgress, [0.06, 0.3], ['0%', '-104%']);
  const doorRightX = useTransform(scrollYProgress, [0.06, 0.3], ['0%', '104%']);
  const doorsOpacity = useTransform(scrollYProgress, [0.24, 0.33], [1, 0]);
  const doorsScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.04]);

  // Table scene
  const tableScale = useTransform(scrollYProgress, [0.1, 0.9], [1.05, 1.34]);
  const tableY = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '-2.5%']);
  const tableScrim = useTransform(scrollYProgress, [0.68, 0.9], [0, 0.4]);

  // Final hero
  const finalOpacity = useTransform(scrollYProgress, [0.83, 0.91], [0, 1]);
  const finalY = useTransform(scrollYProgress, [0.83, 0.92], [36, 0]);

  return (
    <section
      ref={ref}
      aria-label="Entering a Delixius celebration"
      className="entry-sequence relative h-[360svh] bg-[hsl(176_38%_8%)] sm:h-[480svh]"
    >
      <div className="entry-pin sticky top-0 h-[100svh] overflow-hidden">
        {/* Table image — zoomed toward as the camera nears the table */}
        <div className="entry-pin-media absolute inset-0">
          <motion.img
            src={HERO_IMG}
            alt="A beautifully set Delixius catering table"
            style={{ scale: tableScale, y: tableY }}
            className="h-full w-full object-cover will-change-transform"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(176_35%_6%/0.55)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[hsl(176_35%_6%/0.9)] via-[hsl(176_35%_7%/0.22)] to-[hsl(176_35%_7%/0.32)]" />
        <motion.div
          style={{ opacity: tableScrim }}
          className="pointer-events-none absolute inset-0 bg-[hsl(176_38%_7%)]"
        />

        {/* Warm bokeh drifting through the reception */}
        <div className="entry-layer pointer-events-none absolute inset-0 z-10 overflow-hidden">
          <div className="entry-bokeh absolute left-[8%] top-[16%] h-48 w-48 rounded-full bg-[radial-gradient(circle,hsl(40_70%_68%/0.55),transparent_66%)] blur-2xl" />
          <div className="entry-bokeh absolute right-[10%] top-[22%] h-56 w-56 rounded-full bg-[radial-gradient(circle,hsl(38_65%_62%/0.45),transparent_66%)] blur-2xl [animation-delay:-2.5s]" />
          <div className="entry-bokeh absolute bottom-[14%] left-[22%] h-44 w-44 rounded-full bg-[radial-gradient(circle,hsl(40_60%_70%/0.4),transparent_66%)] blur-2xl [animation-delay:-4.5s]" />
          <div className="entry-bokeh absolute bottom-[20%] right-[18%] h-52 w-52 rounded-full bg-[radial-gradient(circle,hsl(36_65%_64%/0.4),transparent_66%)] blur-2xl [animation-delay:-1.2s]" />
        </div>

        {/* Dishes passing in the foreground as the camera approaches the table */}
        <FloatingDish
          progress={scrollYProgress}
          src={PLATED_IMG}
          shape="circle"
          range={[0.49, 0.62, 0.76, 0.88]}
          x={['-85vw', '-24vw', '20vw', '82vw']}
          y={['26vh', '6vh', '-8vh', '-30vh']}
          rotate={[-18, -8, 6, 20]}
          scale={[0.78, 0.98, 1.12, 1.42]}
          className="w-[48vw] max-w-[360px] sm:w-[30vw] sm:max-w-[320px]"
        />
        <FloatingDish
          progress={scrollYProgress}
          src={GALLERY_IMAGES[0].src}
          shape="arch"
          range={[0.52, 0.65, 0.78, 0.89]}
          x={['85vw', '24vw', '-20vw', '-82vw']}
          y={['22vh', '4vh', '-10vh', '-32vh']}
          rotate={[16, 7, -6, -18]}
          scale={[0.76, 0.94, 1.06, 1.3]}
          className="w-[42vw] max-w-[320px] sm:w-[26vw] sm:max-w-[280px]"
        />
        <FloatingDish
          progress={scrollYProgress}
          src={GALLERY_IMAGES[2].src}
          shape="circle"
          range={[0.55, 0.68, 0.8, 0.9]}
          x={['4vw', '0vw', '-3vw', '2vw']}
          y={['55vh', '24vh', '2vh', '-46vh']}
          rotate={[8, -4, 3, -8]}
          scale={[0.52, 0.74, 0.94, 1.34]}
          className="w-[36vw] max-w-[260px] sm:w-[22vw] sm:max-w-[220px]"
        />

        {/* Story beats over the reception */}
        <Beat
          progress={scrollYProgress}
          range={[0.22, 0.29, 0.36, 0.43]}
          index="01 — The reception"
          title="Welcome to the celebration."
          text="Candlelight, conversation, and a room that feels alive."
        />
        <Beat
          progress={scrollYProgress}
          range={[0.39, 0.46, 0.53, 0.59]}
          index="02 — The table"
          title="Set with care. Served with grace."
          text="Every plate is finished at its finest and brought to the table with intention."
        />
        <Beat
          progress={scrollYProgress}
          range={[0.57, 0.64, 0.71, 0.78]}
          index="03 — Dinner is served"
          title="A menu made for the moment."
          text="Seasonal flavours, elegant presentation, and a little theatre at the table."
        />

        {/* Final hero on the table */}
        <motion.div
          style={{
            opacity: finalOpacity,
            y: finalY,
            pointerEvents: atTable ? 'auto' : 'none',
          }}
          className={cn(
            'entry-final absolute inset-0 z-40 flex items-center justify-center px-5 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20',
            atTable ? 'visible' : 'invisible',
          )}
        >
          <div className="mx-auto max-w-4xl text-center text-white">
            <p className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/72 sm:text-[11px]">
              <span className="h-px w-8 bg-white/40" />
              Weddings · Celebrations · Private dining
              <span className="h-px w-8 bg-white/40" />
            </p>
            <h1 className="mt-5 font-serif text-[clamp(2.2rem,7.5vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.035em] sm:mt-6">
              Catering, crafted
              <span className="mt-1 block text-[hsl(40_45%_88%)]">for moments that last.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/76 sm:mt-7 sm:text-lg">
              Delixius brings refined menus, beautiful presentation, and calm, attentive service
              to the celebrations people remember.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
              <Button
                asChild
                className="group h-12 w-full rounded-full bg-[hsl(40_40%_96%)] px-9 text-[11px] font-semibold uppercase tracking-[0.2em] text-[hsl(176_35%_13%)] hover:bg-white sm:w-auto"
              >
                <Link to="/order">
                  Plan your menu
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <a
                href="#catering-preview"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/35 px-9 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
              >
                See our catering
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Cream double doors that part as you scroll */}
        <motion.div
          style={{ opacity: doorsOpacity }}
          className="entry-layer pointer-events-none absolute inset-0 z-50 overflow-hidden"
        >
          <motion.div
            style={{ x: doorLeftX, scale: doorsScale }}
            className="absolute inset-y-0 left-0 w-1/2 origin-left"
          >
            <div className="relative h-full w-full overflow-hidden border-r border-[hsl(38_35%_70%)] bg-[linear-gradient(118deg,hsl(40_46%_97%)_0%,hsl(40_38%_93%)_46%,hsl(38_34%_88%)_100%)]">
              <div className="absolute inset-4 rounded-tl-[2rem] border border-[hsl(38_35%_72%/0.45)] sm:inset-6" />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[hsl(38_35%_80%/0.35)] to-transparent" />
              <span className="absolute right-4 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[hsl(38_45%_58%)] shadow-[0_0_0_4px_hsl(38_45%_58%/0.16)] sm:right-6" />
            </div>
          </motion.div>
          <motion.div
            style={{ x: doorRightX, scale: doorsScale }}
            className="absolute inset-y-0 right-0 w-1/2 origin-right"
          >
            <div className="relative h-full w-full overflow-hidden border-l border-[hsl(38_35%_70%)] bg-[linear-gradient(242deg,hsl(40_46%_97%)_0%,hsl(40_38%_93%)_46%,hsl(38_34%_88%)_100%)]">
              <div className="absolute inset-4 rounded-tr-[2rem] border border-[hsl(38_35%_72%/0.45)] sm:inset-6" />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[hsl(38_35%_80%/0.35)] to-transparent" />
              <span className="absolute left-4 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[hsl(38_45%_58%)] shadow-[0_0_0_4px_hsl(38_45%_58%/0.16)] sm:left-6" />
            </div>
          </motion.div>
        </motion.div>

        {/* Invitation card */}
        <motion.div
          style={{ opacity: inviteOpacity, scale: inviteScale, y: inviteY }}
          className={cn(
            'entry-layer absolute inset-0 z-[60] flex flex-col items-center justify-center px-6 pb-8 pt-8 text-center text-foreground sm:pb-10 sm:pt-10',
            inviteOpen ? 'visible' : 'pointer-events-none invisible',
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[hsl(38_35%_68%)] bg-background shadow-[0_18px_40px_-18px_rgba(23,53,50,0.35)] sm:h-20 sm:w-20">
            <img src={LOGO} alt="Delixius Catering" className="h-full w-full object-cover" />
          </div>
          <p className="mt-3 font-script text-[1.75rem] leading-none text-primary sm:mt-6 sm:text-5xl">
            You&rsquo;re invited
          </p>
          <p className="mt-1 max-w-3xl font-serif text-[clamp(2rem,6.4vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.03em] sm:mt-2">
            An evening of fine catering
          </p>
          <div className="mt-3 flex items-center gap-4 text-[hsl(38_38%_54%)] sm:mt-6">
            <span className="h-px w-10 bg-current opacity-60 sm:w-14" />
            <Sparkles className="h-4 w-4" />
            <span className="h-px w-10 bg-current opacity-60 sm:w-14" />
          </div>
          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted-foreground sm:mt-6 sm:text-base">
            Scroll to step inside — through candlelit doors to the table we&rsquo;ve set with care.
          </p>
          <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.26em] text-primary/70 sm:mt-8 sm:text-[10px] sm:tracking-[0.28em]">
            Weddings · Engagements · Private dining
          </p>

          <div className="mt-5 flex flex-col items-center gap-2.5 sm:mt-10 sm:gap-3">
            <span className="relative block h-8 w-px overflow-hidden bg-primary/15 sm:h-10">
              <span className="scroll-cue-line absolute inset-0 bg-primary" />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-foreground/60">
              Scroll to enter
            </span>
            <a
              href="#trust"
              className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55 underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              Skip intro
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
