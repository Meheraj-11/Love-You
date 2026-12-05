import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { LOVE_LETTER_CONFIG } from '../config/loveConfig';

interface LoveLetterScreenProps {
  isEnvelopeOpen: boolean;
  onOpenEnvelope: () => void;
  onContinue: () => void;
}

const LETTER_HEARTS = [
  { top: '-14px', left: '8%', delay: 0.1, size: 'text-base' },
  { top: '18%', right: '-14px', delay: 0.25, size: 'text-lg' },
  { bottom: '18%', left: '-14px', delay: 0.4, size: 'text-sm' },
  { top: '-10px', right: '14%', delay: 0.55, size: 'text-sm' },
];

export function LoveLetterScreen({
  isEnvelopeOpen,
  onOpenEnvelope,
  onContinue,
}: LoveLetterScreenProps) {
  const [isOpeningFlap, setIsOpeningFlap] = useState(false);
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleEnvelopeClick = () => {
    if (isOpeningFlap || isEnvelopeOpen) return;
    setIsOpeningFlap(true);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    openTimerRef.current = window.setTimeout(
      () => {
        onOpenEnvelope();
      },
      prefersReduced ? 120 : 680,
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex w-full max-w-xl flex-col items-center text-center"
    >
      <AnimatePresence mode="wait">
        {!isEnvelopeOpen ? (
          <motion.div
            key="sealed-envelope"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.35 }}
            className="glass-romantic-card flex w-full flex-col items-center rounded-3xl px-6 py-10 sm:px-12 sm:py-12"
          >
            <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold text-[#381524]">
              A Little Letter For You 💌
            </h1>
            <p className="font-body mt-2 text-sm text-[#74495b] sm:text-base">
              {isOpeningFlap ? 'Opening your letter...' : 'Tap the sealed envelope to open it'}
            </p>

            {/* Interactive CSS Envelope */}
            <button
              type="button"
              onClick={handleEnvelopeClick}
              disabled={isOpeningFlap}
              aria-label="Open love letter envelope"
              className="envelope-perspective group relative mt-10 mb-4 h-48 w-full max-w-[280px] cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#be123c] sm:h-52 sm:max-w-[320px]"
            >
              {/* Envelope Body */}
              <div className="relative h-full w-full overflow-visible rounded-2xl border border-rose-200/80 bg-gradient-to-b from-[#fff5f7] to-[#fde2e9] shadow-[0_22px_45px_-16px_rgba(190,18,60,0.28)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_52px_-14px_rgba(190,18,60,0.36)]">
                {/* Inner Paper Sliding Up on Open */}
                <motion.div
                  initial={false}
                  animate={isOpeningFlap ? { y: -56, scale: 1.03 } : { y: 0, scale: 1 }}
                  transition={{ duration: 0.52, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-4 top-3 z-[5] flex h-32 flex-col items-center justify-start rounded-t-xl border border-rose-100 bg-[#fffdfb] px-4 pt-3 shadow-sm"
                >
                  <span className="font-display text-sm font-semibold text-[#be123c]">
                    {LOVE_LETTER_CONFIG.salutation}
                  </span>
                  <span className="mt-2 h-1 w-24 rounded-full bg-rose-100" />
                  <span className="mt-1.5 h-1 w-32 rounded-full bg-rose-100/80" />
                </motion.div>

                {/* Envelope Front Pocket Wrapper (clips folds inside rounded envelope) */}
                <div className="relative z-10 h-full w-full overflow-hidden rounded-2xl">
                  {/* Left & Right Diagonal Envelope Folds (pure CSS) */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top right, #fbd0dc 50%, transparent 50.5%), linear-gradient(to top left, #f9c2d1 50%, transparent 50.5%)',
                      opacity: 0.94,
                    }}
                  />

                  {/* Bottom Envelope Flap */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-[62%]"
                    style={{
                      clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)',
                      background: 'linear-gradient(180deg, #fff1f4 0%, #fbd2de 100%)',
                    }}
                  />

                  {/* CSS Rose Flourish on Corner */}
                  <div
                    className="css-rose pointer-events-none absolute right-2 bottom-2 z-20 scale-[0.55]"
                    aria-hidden="true"
                  >
                    <span className="css-rose-petal css-rose-petal--1" />
                    <span className="css-rose-petal css-rose-petal--2" />
                    <span className="css-rose-petal css-rose-petal--3" />
                    <span className="css-rose-petal css-rose-petal--4" />
                  </div>
                </div>

                {/* Top Triangular Flap (rotates open in 3D) */}
                <div
                  className={`envelope-flap absolute inset-x-0 top-0 h-[58%] rounded-t-2xl ${
                    isOpeningFlap
                      ? 'envelope-flap--open z-[1]'
                      : 'z-20 group-hover:-rotate-x-12'
                  }`}
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 96%)',
                    background: 'linear-gradient(180deg, #ffe4eb 0%, #fbc2d2 100%)',
                  }}
                />

                {/* Wax Heart Seal */}
                <motion.div
                  animate={isOpeningFlap ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-[46%] left-1/2 z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#f43f5e] to-[#9f1239] text-white shadow-[0_6px_16px_rgba(159,18,57,0.45)] transition-transform duration-200 group-hover:scale-110"
                >
                  <span className="text-lg leading-none" aria-hidden="true">
                    ❤️
                  </span>
                </motion.div>
              </div>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full"
          >
            {/* Small floating hearts around the revealed letter */}
            {LETTER_HEARTS.map((item, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.5, y: 10 }}
                animate={{
                  opacity: [0.5, 0.95, 0.65],
                  y: [0, -8, 0],
                  scale: 1,
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  delay: item.delay,
                  ease: 'easeInOut',
                }}
                style={{
                  top: item.top,
                  left: item.left,
                  right: item.right,
                  bottom: item.bottom,
                }}
                className={`pointer-events-none absolute z-20 select-none ${item.size}`}
                aria-hidden="true"
              >
                💗
              </motion.span>
            ))}

            {/* Warm Cream Stationery Letter */}
            <div className="glass-romantic-card relative rounded-3xl bg-[#fffdfb]/90 px-7 py-9 text-left shadow-[0_28px_64px_-20px_rgba(190,18,60,0.22)] sm:px-12 sm:py-12">
              <div className="mb-6 flex items-center justify-between border-b border-rose-200/70 pb-4">
                <p className="font-display text-2xl font-semibold text-[#be123c] sm:text-3xl">
                  {LOVE_LETTER_CONFIG.salutation}
                </p>
                <div className="css-rose scale-[0.6] opacity-90" aria-hidden="true">
                  <span className="css-rose-petal css-rose-petal--1" />
                  <span className="css-rose-petal css-rose-petal--2" />
                  <span className="css-rose-petal css-rose-petal--3" />
                  <span className="css-rose-petal css-rose-petal--4" />
                </div>
              </div>

              <div className="font-body space-y-4 text-[15px] leading-relaxed text-[#381524] sm:text-base sm:leading-7">
                {LOVE_LETTER_CONFIG.paragraphs.map((line, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.14 + index * 0.08 }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="font-display mt-7 text-right text-2xl font-semibold italic text-[#be123c]"
              >
                {LOVE_LETTER_CONFIG.signature}
              </motion.p>

              <div className="mt-8 flex justify-center border-t border-rose-100 pt-7">
                <button
                  type="button"
                  onClick={onContinue}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e11d48] via-[#f43f5e] to-[#be123c] px-8 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-[0_14px_30px_-8px_rgba(225,29,72,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-6px_rgba(225,29,72,0.62)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#be123c]"
                >
                  <span>Continue ❤️</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
