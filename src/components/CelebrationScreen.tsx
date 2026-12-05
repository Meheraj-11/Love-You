import { useState } from 'react';
import { motion } from 'motion/react';
import { CelebrationCanvas } from './CelebrationCanvas';

interface CelebrationScreenProps {
  onReadLetter: () => void;
}

export function CelebrationScreen({ onReadLetter }: CelebrationScreenProps) {
  const [gifFailed, setGifFailed] = useState(false);

  return (
    <>
      <CelebrationCanvas />

      <motion.section
        initial={{ opacity: 0, scale: 0.9, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -16 }}
        transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
        className="glass-romantic-card relative z-30 w-full max-w-xl rounded-3xl px-6 py-9 text-center sm:px-12 sm:py-12"
      >
        {/* Warm celebration radial glow */}
        <div
          className="pointer-events-none absolute -top-10 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-rose-300/40 blur-3xl"
          aria-hidden="true"
        />

        {/* Cute Happy Cat GIF inside Heart Frame */}
        <motion.div
          initial={{ scale: 0.55, rotate: -6, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 250, damping: 16, delay: 0.08 }}
          className="animate-float-gentle relative mx-auto mb-5 flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44"
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-full bg-pink-300/35 blur-2xl"
            aria-hidden="true"
          />
          {!gifFailed ? (
            <img
              src="/assets/aistudio/giphy__1__ada247e0.gif"
              alt="Joyful sparkly-eyed cat celebrating inside a pink heart"
              referrerPolicy="no-referrer"
              onError={() => setGifFailed(true)}
              className="relative h-full w-full rounded-3xl border-2 border-rose-200/80 bg-white/90 object-contain p-1.5 shadow-[0_16px_34px_-10px_rgba(225,29,72,0.3)]"
            />
          ) : (
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-pink-200/80 text-4xl shadow-inner">
              💖
            </div>
          )}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="font-display text-[clamp(2.4rem,5.5vw,3.9rem)] leading-[1.08] font-bold tracking-tight text-[#be123c]"
        >
          YAYYYYY! ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="font-display mt-2 text-2xl font-semibold text-[#381524] sm:text-3xl"
        >
          You Just Made My Day!
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.28 }}
          className="font-body mx-auto mt-4 max-w-md text-base leading-relaxed text-[#74495b] sm:text-[17px]"
        >
          Some moments become memories, and some people make those moments special. ❤️
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.34 }}
          className="mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={onReadLetter}
            className="btn-romantic-glow inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e11d48] via-[#f43f5e] to-[#be123c] px-8 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-[0_14px_30px_-8px_rgba(225,29,72,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-6px_rgba(225,29,72,0.64)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#be123c]"
          >
            <span>Read My Little Letter 💌</span>
          </button>
        </motion.div>
      </motion.section>
    </>
  );
}
