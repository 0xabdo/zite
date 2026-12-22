import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@project/components/lib/utils';

type Slide = { type: 'video' | 'image'; src: string };

const SLIDES: Slide[] = [
  { type: 'video', src: 'https://res.cloudinary.com/i4kg0fim/video/upload/v1797905070/AQPwbA08Ru5ycmbnClZ9RKvTDnsgYSYu6B5ZcfkFuTXZ1VfHOKoxz3QZc7QYOlt-OD-r2UzziJfbHiKPbPZICkt3_XehwOR2_t6ChZI.mp4' },
  { type: 'image', src: 'https://res.cloudinary.com/i4kg0fim/image/upload/v1797905067/551236427_18011848121788647_2179829259220544107_n.jpg' },
  { type: 'video', src: 'https://res.cloudinary.com/i4kg0fim/video/upload/v1797905069/AQMdKQuALSHHC107_semGe9Avdynil8kzlM9YMRG4CRKPALjToxm3OpPIEUWUdU2XdFVU2Vd1Mnel8SuU1As-td-haf7gyS4kuJOf2A.mp4' },
  { type: 'video', src: 'https://res.cloudinary.com/i4kg0fim/video/upload/v1797905069/AQPMlOEa-ZUA_H20Boir13-qnR9pC61IzM8c-vSidlDf7lK93ASgRcKhQDprwd7qONlLPuZ_EY-x71RN6jlFKiYBLuSCIIVVZd1UlEg.mp4' },
  { type: 'image', src: 'https://res.cloudinary.com/i4kg0fim/image/upload/v1797905067/550829295_18011848259788647_3612638260518815686_n.jpg' },
  { type: 'video', src: 'https://res.cloudinary.com/i4kg0fim/video/upload/v1797905068/AQO_vwiteRnzy_9tUpYx9kf6uhgvJxuGle3R188XY3JEI_svf0Go3HXe4sGPkeKkBs4YiK9enhuIuFfsxMxCNfZqx_4YLD_oMz4I7GI.mp4' },
  { type: 'video', src: 'https://res.cloudinary.com/i4kg0fim/video/upload/v1797905067/AQPj4ewZ4xR8dJrjS8wdqxeK_357se1zVkHKaRYv0hSVrZehbX7JIZ8bBwcf2DAz8VJ2VcjqmZofzjkfF_T8hLwPG9CElTaXX4mB9Js.mp4' },
];

function Media({ slide, active }: { slide: Slide; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (!active) ref.current?.pause(); }, [active]);
  if (slide.type === 'image') return <img src={slide.src} alt="Delixius Catering event" className="h-full w-full object-cover" draggable={false} />;
  return <video ref={ref} src={slide.src} muted playsInline controls={active} preload="metadata" className="h-full w-full bg-black object-cover" />;
}

export function Reviews() {
  const [i, setI] = useState(0);
  const n = SLIDES.length;
  const go = (d: number) => setI(p => (p + d + n) % n);
  const at = (o: number) => (i + o + n) % n;

  return (
    <section id="reviews" className="overflow-hidden bg-secondary/50 py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="font-script text-4xl text-primary">Moments</p>
        <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">From our clients' celebrations</h2>
      </div>
      <div className="relative mx-auto mt-12 flex h-[480px] max-w-5xl items-center justify-center sm:h-[560px]">
        {[-1, 1].map(o => (
          <div key={o} onClick={() => go(o)} className={cn('absolute hidden aspect-[9/16] h-[78%] cursor-pointer overflow-hidden rounded-3xl opacity-40 shadow-lg sm:block', o < 0 ? 'left-[8%] md:left-[18%]' : 'right-[8%] md:right-[18%]')}>
            <Media slide={SLIDES[at(o)]} active={false} />
          </div>
        ))}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.3}
            onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
            className="relative z-10 aspect-[9/16] h-full max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-3xl border-4 border-card shadow-2xl"
          >
            <Media slide={SLIDES[i]} active />
          </motion.div>
        </AnimatePresence>
        <button aria-label="Previous" onClick={() => go(-1)} className="absolute left-2 z-20 rounded-full bg-card/90 p-3 text-primary shadow-md transition hover:bg-card sm:left-4"><ChevronLeft className="h-5 w-5" /></button>
        <button aria-label="Next" onClick={() => go(1)} className="absolute right-2 z-20 rounded-full bg-card/90 p-3 text-primary shadow-md transition hover:bg-card sm:right-4"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {SLIDES.map((_, d) => (
          <button key={d} aria-label={`Slide ${d + 1}`} onClick={() => setI(d)} className={cn('h-2 rounded-full transition-all', d === i ? 'w-8 bg-primary' : 'w-2 bg-primary/25')} />
        ))}
      </div>
    </section>
  );
}
