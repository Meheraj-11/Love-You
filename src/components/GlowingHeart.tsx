import { motion } from 'motion/react';
import type { CSSProperties } from 'react';

interface GlowingHeartProps {
  size?: 'md' | 'lg';
  isBlooming?: boolean;
  withSparkles?: boolean;
}

const HEART_SPARKLES = [
  { top: '-6%', left: '14%', delay: '0s', duration: '2.6s', size: 15 },
  { top: '6%', right: '8%', delay: '0.6s', duration: '3.1s', size: 18 },
  { bottom: '12%', left: '4%', delay: '1.1s', duration: '2.9s', size: 13 },
  { bottom: '4%', right: '14%', delay: '0.3s', duration: '3.4s', size: 16 },
];

export function GlowingHeart({
  size = 'lg',
  isBlooming = false,
  withSparkles = false,
}: GlowingHeartProps) {
  const dimensionClass =
    size === 'lg' ? 'h-28 w-28 sm:h-32 sm:w-32' : 'h-24 w-24 sm:h-28 sm:w-28';

  return (
    <div className="relative mx-auto flex items-center justify-center">
      {/* Soft radial aura */}
      <div
        className="pointer-events-none absolute h-36 w-36 rounded-full bg-rose-400/25 blur-2xl sm:h-44 sm:w-44"
        aria-hidden="true"
      />

      {withSparkles &&
        HEART_SPARKLES.map((sp, index) => {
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
              key={index}
              viewBox="0 0 24 24"
              width={sp.size}
              height={sp.size}
              className="animate-sparkle pointer-events-none absolute text-rose-500/80"
              style={style}
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
            </svg>
          );
        })}

      <motion.div
        animate={
          isBlooming
            ? { scale: [1, 1.32, 1.18], rotate: [0, -6, 4, 0] }
            : { scale: 1 }
        }
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex items-center justify-center ${dimensionClass}`}
      >
        <svg
          viewBox="0 0 120 112"
          className="animate-pulse-glow h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="romanticHeartGrad" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="45%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
            <radialGradient id="heartInnerShine" cx="35%" cy="30%" r="45%">
              <stop offset="0%" stopColor="#fff1f2" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#fff1f2" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M60 103.5C57.2 101.2 12 69.5 12 39.2C12 22.8 24.8 10 41.1 10C50.4 10 59.1 14.6 64.2 22C69.3 14.6 78 10 87.3 10C103.6 10 116.4 22.8 116.4 39.2C116.4 69.5 71.2 101.2 68.4 103.5C65.9 105.5 62.5 105.5 60 103.5Z"
            transform="translate(-4.2, 0)"
            fill="url(#romanticHeartGrad)"
          />
          <path
            d="M60 103.5C57.2 101.2 12 69.5 12 39.2C12 22.8 24.8 10 41.1 10C50.4 10 59.1 14.6 64.2 22C69.3 14.6 78 10 87.3 10C103.6 10 116.4 22.8 116.4 39.2C116.4 69.5 71.2 101.2 68.4 103.5C65.9 105.5 62.5 105.5 60 103.5Z"
            transform="translate(-4.2, 0)"
            fill="url(#heartInnerShine)"
          />
        </svg>
      </motion.div>
    </div>
  );
}
