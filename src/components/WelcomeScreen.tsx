import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { GlowingHeart } from './GlowingHeart';

interface WelcomeScreenProps {
  onOpenSurprise: () => void;
}

export function WelcomeScreen({ onOpenSurprise }: WelcomeScreenProps) {
  const [isBlooming, setIsBlooming] = useState(false);
  const [gifFailed, setGifFailed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpenClick = () => {
    if (isBlooming) return;
    setIsBlooming(true);
    timerRef.current = window.setTimeout(() => {
      onOpenSurprise();
    }, 380);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="glass-romantic-card relative w-full max-w-xl rounded-3xl px-6 py-9 text-center sm:px-12 sm:py-12"
    >
      {/* Subtle CSS Rose Accent */}
      <div className="mb-4 flex items-center justify-center" aria-hidden="true">
        <div className="css-rose scale-75 opacity-90">
          <span className="css-rose-petal css-rose-petal--1" />
          <span className="css-rose-petal css-rose-petal--2" />
          <span className="css-rose-petal css-rose-petal--3" />
          <span className="css-rose-petal css-rose-petal--4" />
        </div>
      </div>

      {/* First-Entry Romantic "LOVE YOU" Cat GIF */}
      <motion.div
        animate={
          isBlooming
            ? { scale: 1.08, y: -4 }
            : { scale: 1, y: 0 }
        }
        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        className="animate-float-gentle relative mx-auto mb-6 flex w-full max-w-[260px] items-center justify-center sm:max-w-[300px]"
      >
        <div
          className="pointer-events-none absolute -inset-3 rounded-3xl bg-rose-300/30 blur-2xl"
          aria-hidden="true"
        />

        {!gifFailed ? (
          <div className="relative w-full overflow-hidden rounded-2xl border-2 border-rose-200/85 bg-white/80 shadow-[0_16px_36px_-10px_rgba(225,29,72,0.28)]">
            <img
              src="/assets/aistudio/giphy_3e153540.gif"
              alt="Cute waving cat saying LOVE YOU"
              referrerPolicy="no-referrer"
              onError={() => setGifFailed(true)}
              className="aspect-video w-full object-cover"
            />
          </div>
        ) : (
          <GlowingHeart size="lg" isBlooming={isBlooming} />
        )}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="font-display mx-auto max-w-md text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.12] font-semibold tracking-tight text-[#381524]"
      >
        I Have A Little Surprise For You...
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16 }}
        className="font-body mx-auto mt-3.5 max-w-sm text-base leading-relaxed text-[#74495b] sm:text-lg"
      >
        Someone special has something to ask you.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.22 }}
        className="mt-8 flex justify-center"
      >
        <button
          type="button"
          onClick={handleOpenClick}
          disabled={isBlooming}
          className="btn-romantic-glow inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e11d48] via-[#f43f5e] to-[#be123c] px-8 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-[0_14px_30px_-8px_rgba(225,29,72,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-6px_rgba(225,29,72,0.64)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#be123c] disabled:opacity-90"
        >
          <span>Open Your Surprise ❤️</span>
        </button>
      </motion.div>
    </motion.section>
  );
}
