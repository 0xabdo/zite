import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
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

  return (
    <section id="reviews" className="overflow-hidden bg-secondary/50 py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="font-script text-4xl text-primary">Moments</p>
        <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">From our clients' celebrations</h2>
      </div>
      <motion.div
        className="relative mx-auto mt-12 flex h-[440px] items-center justify-center sm:h-[540px]"
        onPanEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
      >
        {SLIDES.map((slide, d) => {
          let o = d - i;
          if (o > n / 2) o -= n;
          if (o < -n / 2) o += n;
          const a = Math.abs(o);
          return (
            <motion.div
              key={d}
              onClick={() => o !== 0 && go(o)}
              initial={false}
              animate={{ x: `${o * 58}%`, scale: 1 - a * 0.13, opacity: a > 3 ? 0 : 1 - a * 0.22 }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              style={{ zIndex: 10 - a }}
              className={cn('absolute aspect-[9/16] h-full max-w-[calc(100vw-5rem)] overflow-hidden rounded-3xl shadow-xl', o === 0 ? 'border-4 border-card shadow-2xl' : 'cursor-pointer')}
            >
              <Media slide={slide} active={o === 0} />
              {o !== 0 && <div className="absolute inset-0 bg-background/10" />}
            </motion.div>
          );
        })}
        <button aria-label="Previous" onClick={() => go(-1)} className="absolute left-2 z-20 rounded-full bg-card/90 p-3 text-primary shadow-md transition hover:bg-card sm:left-6"><ChevronLeft className="h-5 w-5" /></button>
        <button aria-label="Next" onClick={() => go(1)} className="absolute right-2 z-20 rounded-full bg-card/90 p-3 text-primary shadow-md transition hover:bg-card sm:right-6"><ChevronRight className="h-5 w-5" /></button>
      </motion.div>
      <div className="mt-8 flex justify-center gap-2">
        {SLIDES.map((_, d) => (
          <button key={d} aria-label={`Slide ${d + 1}`} onClick={() => setI(d)} className={cn('h-2 rounded-full transition-all', d === i ? 'w-8 bg-primary' : 'w-2 bg-primary/25')} />
        ))}
      </div>
    </section>
  );
}
