import { useCallback, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { NO_BUTTON_HINTS } from '../config/loveConfig';

interface QuestionScreenProps {
  onAcceptYes: () => void;
  onNoDodge: () => void;
}

interface DodgeState {
  hasDodged: boolean;
  startX: number;
  startY: number;
  x: number;
  y: number;
  count: number;
}

export function QuestionScreen({ onAcceptYes, onNoDodge }: QuestionScreenProps) {
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const yesButtonRef = useRef<HTMLButtonElement | null>(null);
  const noButtonRef = useRef<HTMLButtonElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const [dodge, setDodge] = useState<DodgeState>({
    hasDodged: false,
    startX: 0,
    startY: 0,
    x: 0,
    y: 0,
    count: 0,
  });

  const relocateNoButton = useCallback(() => {
    const arena = arenaRef.current;
    const yesBtn = yesButtonRef.current;
    const noBtn = noButtonRef.current;

    if (!arena || !yesBtn || !noBtn) return;

    const arenaRect = arena.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();

    const padding = 8;
    const maxX = Math.max(padding, arenaRect.width - noRect.width - padding);
    const maxY = Math.max(padding, arenaRect.height - noRect.height - padding);

    const currentRelX = noRect.left - arenaRect.left;
    const currentRelY = noRect.top - arenaRect.top;

    const yesRelLeft = yesRect.left - arenaRect.left;
    const yesRelTop = yesRect.top - arenaRect.top;
    const yesRelRight = yesRelLeft + yesRect.width;
    const yesRelBottom = yesRelTop + yesRect.height;

    const safeMargin = 14;
    let bestX = maxX;
    let bestY = maxY;

    for (let attempt = 0; attempt < 32; attempt += 1) {
      const candidateX = padding + Math.random() * (maxX - padding);
      const candidateY = padding + Math.random() * (maxY - padding);

      const candidateRight = candidateX + noRect.width;
      const candidateBottom = candidateY + noRect.height;

      const overlapsYes =
        candidateX < yesRelRight + safeMargin &&
        candidateRight > yesRelLeft - safeMargin &&
        candidateY < yesRelBottom + safeMargin &&
        candidateBottom > yesRelTop - safeMargin;

      const movedEnough =
        Math.hypot(candidateX - currentRelX, candidateY - currentRelY) > 54;

      if (!overlapsYes && movedEnough) {
        bestX = candidateX;
        bestY = candidateY;
        break;
      }
    }

    onNoDodge();
    setDodge((prev) => ({
      hasDodged: true,
      startX: prev.hasDodged ? prev.x : currentRelX,
      startY: prev.hasDodged ? prev.y : currentRelY,
      x: bestX,
      y: bestY,
      count: prev.count + 1,
    }));
  }, [onNoDodge]);

  const noScale = Math.max(0.78, 1 - dodge.count * 0.045);
  const currentHint =
    dodge.count > 0
      ? NO_BUTTON_HINTS[(dodge.count - 1) % NO_BUTTON_HINTS.length]
      : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.96 }}
      transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
      className="glass-romantic-card relative w-full max-w-xl rounded-3xl px-6 py-8 text-center sm:px-12 sm:py-11"
    >
      {/* Cute Kitten Offering a Rose */}
      <motion.div
        initial={{ opacity: 0, scale: 0.84, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.08 }}
        className="animate-float-gentle relative mx-auto mb-5 flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-full bg-rose-300/35 blur-2xl"
          aria-hidden="true"
        />
        {!imgFailed ? (
          <img
            src="/assets/aistudio/giphy_ea34a2b6.gif"
            alt="Cute kitten offering a red rose"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="relative h-full w-full rounded-full border-2 border-rose-200/90 object-cover shadow-[0_14px_32px_-10px_rgba(190,18,60,0.32)]"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-rose-200 bg-rose-50 text-4xl">
            🌹
          </div>
        )}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.14 }}
        className="font-display mx-auto max-w-md text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.1] font-semibold tracking-tight text-[#381524]"
      >
        Will You Be Mine? ❤️
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="font-body mx-auto mt-3 max-w-sm text-base leading-relaxed text-[#74495b] sm:text-lg"
      >
        I have something special to ask you...
      </motion.p>

      {/* Playful Hint Line (fixed height so layout never jumps) */}
      <div className="mt-3.5 flex min-h-[26px] items-center justify-center">
        {currentHint && (
          <motion.p
            key={dodge.count}
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22 }}
            className="text-sm font-medium text-[#be123c]"
          >
            {currentHint}
          </motion.p>
        )}
      </div>

      {/* Bounded Playful Interactive Arena */}
      <div
        ref={arenaRef}
        className="relative mx-auto mt-4 flex min-h-[192px] w-full max-w-md items-center justify-center sm:min-h-[176px]"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            ref={yesButtonRef}
            type="button"
            onClick={onAcceptYes}
            className="btn-romantic-glow relative z-10 inline-flex min-h-[50px] min-w-[144px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e11d48] via-[#f43f5e] to-[#be123c] px-8 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-[0_14px_32px_-6px_rgba(225,29,72,0.55)] transition-all duration-200 hover:scale-105 hover:shadow-[0_20px_40px_-4px_rgba(225,29,72,0.68)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#be123c]"
          >
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>YES! ❤️</span>
          </button>

          {!dodge.hasDodged && (
            <button
              ref={noButtonRef}
              type="button"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  relocateNoButton();
                }
              }}
              onClick={relocateNoButton}
              className="inline-flex min-h-[48px] min-w-[126px] items-center justify-center rounded-full border border-rose-200/90 bg-white/85 px-7 py-3 text-base font-medium whitespace-nowrap text-[#74495b] shadow-sm transition-all duration-200 hover:border-rose-300 hover:bg-rose-50/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-400"
            >
              NO 🙈
            </button>
          )}
        </div>

        {dodge.hasDodged && (
          <motion.button
            ref={noButtonRef}
            type="button"
            initial={{
              x: dodge.startX,
              y: dodge.startY,
              scale: 1,
            }}
            animate={{
              x: dodge.x,
              y: dodge.y,
              scale: noScale,
            }}
            transition={{
              type: 'spring',
              stiffness: 340,
              damping: 22,
              mass: 0.75,
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                relocateNoButton();
              }
            }}
            onClick={relocateNoButton}
            style={{ position: 'absolute', top: 0, left: 0 }}
            className="z-20 inline-flex min-h-[44px] min-w-[116px] items-center justify-center rounded-full border border-rose-200 bg-white/95 px-6 py-2.5 text-sm font-medium whitespace-nowrap text-[#74495b] shadow-md transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-400"
          >
            NO 🙈
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}
