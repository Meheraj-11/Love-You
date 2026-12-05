import { useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { GlowingHeart } from './GlowingHeart';

interface FinalSurpriseScreenProps {
  onRestart: () => void;
}

const FINAL_SPARKLES = [
  { top: '-10%', left: '8%', delay: '0s', duration: '2.6s', size: 15 },
  { top: '8%', right: '4%', delay: '0.5s', duration: '3.1s', size: 18 },
  { bottom: '12%', left: '2%', delay: '1.0s', duration: '2.9s', size: 14 },
  { bottom: '2%', right: '10%', delay: '0.3s', duration: '3.4s', size: 16 },
];

export function FinalSurpriseScreen({ onRestart }: FinalSurpriseScreenProps) {
  const [gifFailed, setGifFailed] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.97 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className="glass-romantic-card relative w-full max-w-xl rounded-3xl px-6 py-9 text-center sm:px-12 sm:py-12"
    >
      {/* Cute Heart-Balloon Cat GIF on the Final Screen */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.88 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 210, damping: 18, delay: 0.08 }}
        className="animate-float-gentle relative mx-auto mb-6 flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48"
      >
        <div
          className="pointer-events-none absolute -inset-3 rounded-full bg-rose-300/35 blur-2xl"
          aria-hidden="true"
        />

        {FINAL_SPARKLES.map((sp, idx) => {
          const style = {
            top: sp.top,
            left: sp.left,
            right: sp.right,
            bottom: sp.bottom,
            '--sparkle-delay': sp.delay,
            '--sparkle-duration': sp.duration,
          } as CSSProperties;

          return (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              width={sp.size}
              height={sp.size}
              className="animate-sparkle pointer-events-none absolute z-20 text-rose-500/80"
              style={style}
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
            </svg>
          );
        })}

        {!gifFailed ? (
          <img
            src="/assets/aistudio/giphy__2__7b864b0e.gif"
            alt="Cute cat floating with a red heart balloon"
            referrerPolicy="no-referrer"
            onError={() => setGifFailed(true)}
            className="relative h-full w-full rounded-3xl border-2 border-rose-200/85 bg-[#d9f3fc] object-cover shadow-[0_16px_36px_-10px_rgba(225,29,72,0.3)]"
          />
        ) : (
          <GlowingHeart size="md" withSparkles />
        )}
      </motion.div>

      <h1 className="font-display mx-auto max-w-md text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.12] font-semibold tracking-tight text-[#381524]">
        Thank You For Being Here! ❤️
      </h1>

      <p className="font-body mx-auto mt-3.5 max-w-sm text-base leading-relaxed text-[#74495b] sm:text-lg">
        Every beautiful story deserves a little magic.
      </p>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-rose-300/80 bg-white/90 px-8 py-3.5 text-base font-semibold whitespace-nowrap text-[#be123c] shadow-[0_10px_24px_-8px_rgba(190,18,60,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-400 hover:bg-rose-50/90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#be123c]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Experience Again ↻</span>
        </button>
      </div>
    </motion.section>
  );
}
