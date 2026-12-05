import type { CSSProperties } from 'react';

interface FloatingHeartSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  color: string;
  opacity: number;
}

const FLOATING_HEARTS: FloatingHeartSpec[] = [
  { id: 1, left: '6%', size: 12, duration: '15s', delay: '-2s', driftX: '20px', color: '#fb7185', opacity: 0.34 },
  { id: 2, left: '15%', size: 18, duration: '18s', delay: '-7s', driftX: '-24px', color: '#fda4af', opacity: 0.42 },
  { id: 3, left: '26%', size: 10, duration: '13s', delay: '-4s', driftX: '14px', color: '#e9d5ff', opacity: 0.5 },
  { id: 4, left: '38%', size: 15, duration: '17s', delay: '-11s', driftX: '-18px', color: '#f43f5e', opacity: 0.28 },
  { id: 5, left: '50%', size: 13, duration: '14s', delay: '-6s', driftX: '22px', color: '#fda4af', opacity: 0.38 },
  { id: 6, left: '62%', size: 19, duration: '19s', delay: '-9s', driftX: '-22px', color: '#fb7185', opacity: 0.32 },
  { id: 7, left: '74%', size: 11, duration: '12.5s', delay: '-1s', driftX: '16px', color: '#d8b4fe', opacity: 0.45 },
  { id: 8, left: '84%', size: 16, duration: '16s', delay: '-12s', driftX: '-16px', color: '#f43f5e', opacity: 0.3 },
  { id: 9, left: '93%', size: 13, duration: '14.5s', delay: '-5s', driftX: '18px', color: '#fda4af', opacity: 0.36 },
  { id: 10, left: '44%', size: 11, duration: '16.5s', delay: '-14s', driftX: '-12px', color: '#fb7185', opacity: 0.3 },
];

interface SideRoamingParticle {
  id: number;
  top: string;
  sideStyle: CSSProperties;
  size: number;
  duration: string;
  delay: string;
  roamX: string;
  roamY: string;
  color: string;
  kind: 'heart' | 'dot';
}

const SIDE_ROAMING_PARTICLES: SideRoamingParticle[] = [
  // Left-side roaming love particles
  { id: 1, top: '16%', sideStyle: { left: '3%' }, size: 14, duration: '8.5s', delay: '0s', roamX: '24px', roamY: '-28px', color: '#f43f5e', kind: 'heart' },
  { id: 2, top: '34%', sideStyle: { left: '7%' }, size: 11, duration: '10s', delay: '-3s', roamX: '-18px', roamY: '26px', color: '#fb7185', kind: 'heart' },
  { id: 3, top: '52%', sideStyle: { left: '4%' }, size: 16, duration: '9.5s', delay: '-5s', roamX: '28px', roamY: '-20px', color: '#e879f9', kind: 'heart' },
  { id: 4, top: '70%', sideStyle: { left: '8%' }, size: 12, duration: '11s', delay: '-2s', roamX: '-14px', roamY: '-30px', color: '#fda4af', kind: 'heart' },
  { id: 5, top: '84%', sideStyle: { left: '5%' }, size: 8, duration: '7.5s', delay: '-4s', roamX: '20px', roamY: '18px', color: '#f43f5e', kind: 'dot' },
  { id: 6, top: '25%', sideStyle: { left: '14%' }, size: 10, duration: '10.5s', delay: '-6s', roamX: '-22px', roamY: '24px', color: '#c084fc', kind: 'heart' },
  // Right-side roaming love particles
  { id: 7, top: '18%', sideStyle: { right: '4%' }, size: 15, duration: '9s', delay: '-1s', roamX: '-26px', roamY: '24px', color: '#f43f5e', kind: 'heart' },
  { id: 8, top: '37%', sideStyle: { right: '8%' }, size: 12, duration: '10.5s', delay: '-4s', roamX: '18px', roamY: '-26px', color: '#fda4af', kind: 'heart' },
  { id: 9, top: '55%', sideStyle: { right: '5%' }, size: 15, duration: '8.8s', delay: '-6s', roamX: '-24px', roamY: '-22px', color: '#fb7185', kind: 'heart' },
  { id: 10, top: '73%', sideStyle: { right: '9%' }, size: 11, duration: '11.2s', delay: '-2.5s', roamX: '16px', roamY: '22px', color: '#d8b4fe', kind: 'heart' },
  { id: 11, top: '85%', sideStyle: { right: '4%' }, size: 8, duration: '7.8s', delay: '-5.5s', roamX: '-18px', roamY: '-20px', color: '#be123c', kind: 'dot' },
  { id: 12, top: '28%', sideStyle: { right: '14%' }, size: 10, duration: '10s', delay: '-3.5s', roamX: '22px', roamY: '20px', color: '#f43f5e', kind: 'heart' },
];

interface PetalSpec {
  id: number;
  left: string;
  duration: string;
  delay: string;
  drift: string;
  size: number;
}

const DRIFTING_PETALS: PetalSpec[] = [
  { id: 1, left: '12%', duration: '17s', delay: '-3s', drift: '48px', size: 12 },
  { id: 2, left: '33%', duration: '21s', delay: '-10s', drift: '-36px', size: 10 },
  { id: 3, left: '58%', duration: '16s', delay: '-6s', drift: '42px', size: 13 },
  { id: 4, left: '79%', duration: '19s', delay: '-13s', drift: '-44px', size: 11 },
  { id: 5, left: '90%', duration: '18s', delay: '-2s', drift: '-30px', size: 10 },
];

interface SparkleSpec {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
}

const AMBIENT_SPARKLES: SparkleSpec[] = [
  { id: 1, top: '14%', left: '18%', size: 14, duration: '3.4s', delay: '0s' },
  { id: 2, top: '24%', left: '82%', size: 16, duration: '4.1s', delay: '0.8s' },
  { id: 3, top: '68%', left: '12%', size: 12, duration: '3.8s', delay: '1.4s' },
  { id: 4, top: '76%', left: '88%', size: 15, duration: '3.1s', delay: '0.4s' },
  { id: 5, top: '42%', left: '91%', size: 11, duration: '4.5s', delay: '1.9s' },
];

export function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Silk ambient glow orbs */}
      <div className="animate-silk-drift absolute -top-24 -left-24 h-72 w-72 rounded-full bg-rose-200/35 blur-3xl sm:h-[28rem] sm:w-[28rem]" />
      <div
        className="animate-silk-drift absolute top-1/4 -right-24 h-64 w-64 rounded-full bg-purple-200/35 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        style={{ animationDelay: '-5s' }}
      />
      <div
        className="animate-silk-drift absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        style={{ animationDelay: '-9s' }}
      />

      {/* Side-roaming floating love particles */}
      {SIDE_ROAMING_PARTICLES.map((particle) => {
        const style = {
          top: particle.top,
          ...particle.sideStyle,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          backgroundColor: particle.color,
          '--roam-duration': particle.duration,
          '--roam-delay': particle.delay,
          '--roam-x': particle.roamX,
          '--roam-y': particle.roamY,
        } as CSSProperties;

        if (particle.kind === 'dot') {
          return (
            <span
              key={`side-${particle.id}`}
              className="animate-roam-love absolute rounded-full opacity-45 blur-[0.4px]"
              style={style}
            />
          );
        }

        return (
          <span
            key={`side-${particle.id}`}
            className="css-heart animate-roam-love absolute opacity-50"
            style={style}
          />
        );
      })}

      {/* Rising CSS floating hearts */}
      {FLOATING_HEARTS.map((heart) => {
        const style = {
          left: heart.left,
          bottom: '-48px',
          width: `${heart.size}px`,
          height: `${heart.size}px`,
          backgroundColor: heart.color,
          opacity: heart.opacity,
          '--duration': heart.duration,
          '--delay': heart.delay,
          '--drift-x': heart.driftX,
        } as CSSProperties;

        return (
          <span
            key={heart.id}
            className="css-heart animate-float-heart absolute"
            style={style}
          />
        );
      })}

      {/* Soft CSS falling rose petals */}
      {DRIFTING_PETALS.map((petal) => {
        const style = {
          left: petal.left,
          top: '-24px',
          width: `${petal.size}px`,
          height: `${Math.round(petal.size * 1.3)}px`,
          '--petal-duration': petal.duration,
          '--petal-delay': petal.delay,
          '--petal-drift': petal.drift,
        } as CSSProperties;

        return (
          <span
            key={petal.id}
            className="animate-petal-fall absolute rounded-[70%_30%_65%_35%/40%_65%_35%_60%] bg-gradient-to-br from-rose-200/70 to-pink-300/60 blur-[0.3px]"
            style={style}
          />
        );
      })}

      {/* Twinkling inline SVG sparkles */}
      {AMBIENT_SPARKLES.map((sparkle) => {
        const style = {
          top: sparkle.top,
          left: sparkle.left,
          '--sparkle-duration': sparkle.duration,
          '--sparkle-delay': sparkle.delay,
        } as CSSProperties;

        return (
          <svg
            key={sparkle.id}
            viewBox="0 0 24 24"
            width={sparkle.size}
            height={sparkle.size}
            className="animate-sparkle absolute text-rose-400/65"
            style={style}
            fill="currentColor"
          >
            <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
          </svg>
        );
      })}
    </div>
  );
}
