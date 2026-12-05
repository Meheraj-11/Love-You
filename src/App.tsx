import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HeartCursorTrail } from './components/HeartCursorTrail';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { CelebrationScreen } from './components/CelebrationScreen';
import { LoveLetterScreen } from './components/LoveLetterScreen';
import { ScratchRevealScreen } from './components/ScratchRevealScreen';
import { FinalSurpriseScreen } from './components/FinalSurpriseScreen';

type SurpriseStep = 1 | 2 | 3 | 4 | 5 | 6;

const BACKGROUND_SONG_SRC = '/assets/aistudio/JMSN_-_Love_Me__Official_Video__910b0f7d.mp3';

export default function App() {
  const [currentStep, setCurrentStep] = useState<SurpriseStep>(1);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSongPlaying, setIsSongPlaying] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.6;
    audio.loop = true;

    let unlocked = false;

    const tryStartAudio = async () => {
      if (userMutedRef.current || !audioRef.current) return;
      try {
        await audioRef.current.play();
        unlocked = true;
        setIsSongPlaying(true);
        setNeedsGesture(false);
        removeUnlockListeners();
      } catch {
        setNeedsGesture(true);
      }
    };

    const handleFirstInteraction = () => {
      if (unlocked || userMutedRef.current) return;
      void tryStartAudio();
    };

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, {
      capture: true,
      passive: true,
    });
    window.addEventListener('touchstart', handleFirstInteraction, {
      capture: true,
      passive: true,
    });
    window.addEventListener('keydown', handleFirstInteraction, {
      capture: true,
      passive: true,
    });

    // Attempt immediate autoplay as soon as user enters
    void tryStartAudio();

    return () => {
      removeUnlockListeners();
      audio.pause();
    };
  }, []);

  const handleToggleSound = useCallback(() => {
    const audio = audioRef.current;

    // If browser blocked autoplay and user clicks "Play Music", start playing without muting
    if (audio && audio.paused && !isMuted) {
      userMutedRef.current = false;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          setIsSongPlaying(true);
          setNeedsGesture(false);
        })
        .catch(() => {
          setNeedsGesture(true);
        });
      return;
    }

    setIsMuted((prev) => {
      const nextMuted = !prev;
      userMutedRef.current = nextMuted;

      if (audio) {
        audio.muted = nextMuted;
        if (!nextMuted && audio.paused) {
          audio
            .play()
            .then(() => {
              setIsSongPlaying(true);
              setNeedsGesture(false);
            })
            .catch(() => {
              setNeedsGesture(true);
            });
        }
      }

      return nextMuted;
    });
  }, [isMuted]);

  const handleOpenSurprise = useCallback(() => {
    setCurrentStep(2);
  }, []);

  const handleAcceptYes = useCallback(() => {
    setCurrentStep(3);
  }, []);

  const handleNoDodge = useCallback(() => {
    // Keep background song playing smoothly without distracting sound pops
  }, []);

  const handleReadLetter = useCallback(() => {
    setIsEnvelopeOpen(false);
    setCurrentStep(4);
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    setIsEnvelopeOpen(true);
  }, []);

  const handleGoScratch = useCallback(() => {
    setCurrentStep(5);
  }, []);

  const handleGoFinal = useCallback(() => {
    setCurrentStep(6);
  }, []);

  const handleRestart = useCallback(() => {
    setIsEnvelopeOpen(false);
    setCurrentStep(1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="blush-silk-canvas relative flex min-h-dvh w-full flex-col justify-between overflow-x-hidden">
        {/* Persistent Background Song: plays uninterrupted across all screens */}
        <audio
          ref={audioRef}
          src={BACKGROUND_SONG_SRC}
          autoPlay
          loop
          preload="auto"
          playsInline
          onPlaying={() => {
            setIsSongPlaying(true);
            setNeedsGesture(false);
          }}
        />

        <AmbientBackdrop />
        <HeartCursorTrail />

        {/* Minimal Top Control Bar: Clean Music Mute/Play Toggle */}
        <header className="relative z-40 flex w-full items-center justify-end px-4 pt-4 sm:px-6 sm:pt-5">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            aria-pressed={!isMuted}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-rose-200/75 bg-white/75 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-[#74495b] shadow-sm backdrop-blur-md transition-colors duration-200 hover:border-rose-300 hover:bg-white/95 hover:text-[#be123c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c]"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Music Off</span>
              </>
            ) : needsGesture && !isSongPlaying ? (
              <>
                <Music className="h-4 w-4 shrink-0 text-[#be123c]" aria-hidden="true" />
                <span>Play Music</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 shrink-0 text-[#be123c]" aria-hidden="true" />
                <span className="hidden sm:inline">Music On</span>
              </>
            )}
          </button>
        </header>

        {/* Centered Six-Screen Interactive Experience */}
        <main className="relative z-30 flex flex-1 items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <WelcomeScreen key="step-1" onOpenSurprise={handleOpenSurprise} />
            )}
            {currentStep === 2 && (
              <QuestionScreen
                key="step-2"
                onAcceptYes={handleAcceptYes}
                onNoDodge={handleNoDodge}
              />
            )}
            {currentStep === 3 && (
              <CelebrationScreen key="step-3" onReadLetter={handleReadLetter} />
            )}
            {currentStep === 4 && (
              <LoveLetterScreen
                key="step-4"
                isEnvelopeOpen={isEnvelopeOpen}
                onOpenEnvelope={handleOpenEnvelope}
                onContinue={handleGoScratch}
              />
            )}
            {currentStep === 5 && (
              <ScratchRevealScreen key="step-5" onContinue={handleGoFinal} />
            )}
            {currentStep === 6 && (
              <FinalSurpriseScreen key="step-6" onRestart={handleRestart} />
            )}
          </AnimatePresence>
        </main>

        {/* Subtle Romantic Footer */}
        <footer className="relative z-30 w-full px-4 pb-5 pt-2 text-center text-xs tracking-wide text-[#74495b]/85">
          <span className="inline-flex items-center justify-center gap-1.5">
            <span aria-hidden="true">❤️</span>
            <span>Developed by Meheraj</span>
          </span>
        </footer>
      </div>
    </MotionConfig>
  );
}
