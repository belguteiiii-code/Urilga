/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronDown, Clock, MapPin, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { voiceNarration, type VoiceState } from './audio/voiceNarration';
import { youtubeMusic } from './audio/youtubeMusic';
import { ControlBar } from './components/ControlBar';
import { CountdownTimer } from './components/CountdownTimer';
import { FortuneBlessingDraw } from './components/FortuneBlessingDraw';
import { OpeningCurtain } from './components/OpeningCurtain';
import {
  CeremonialCrest,
  CrimsonGoldDivider,
  FestiveTreeSilhouette,
  GoldenDivider,
  HangingOrnaments,
  PorcelainCorners,
} from './components/Ornaments';
import { ProgramTimeline } from './components/ProgramTimeline';
import {
  SnowAndSparkles,
  triggerFireworkBurst,
  triggerFireworkSalute,
} from './components/SnowAndSparkles';

const HERO_DESKTOP_IMG = '/src/assets/images/crimson_gala_hall_1798016010382.jpg';
const HERO_MOBILE_IMG = '/src/assets/images/crimson_pine_frame_1798016011363.jpg';
const FOOTER_ORNAMENTS_IMG = '/src/assets/images/crimson_gold_baubles_1798016011667.jpg';

const EVENT_DATE_TEXT = '12 сарын 26';
const EVENT_TIME_TEXT = '18:00';
const EVENT_LOCATION_TEXT = 'Соёлын төв';
const EVENT_TARGET_ISO = '2026-12-26T18:00:00';

const AUTO_SCROLL_SPEED = 36; // px per second — calm, comfortable ceremonial reading pace

function loadGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return params.get('g')?.trim() ?? '';
}

export default function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [guestName] = useState<string>(loadGuestNameFromUrl);
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({});
  const [voiceState, setVoiceState] = useState<VoiceState>({
    isPlaying: false,
    phraseIndex: -1,
    progress: 0,
  });

  const autoScrollRef = useRef(false);
  const isMusicPlayingRef = useRef(false);
  const scrollAccumulatorRef = useRef(0);
  const startTimerRef = useRef<number | null>(null);
  const replayTimerRef = useRef<number | null>(null);
  const voiceDelayTimerRef = useRef<number | null>(null);
  const finaleFiredRef = useRef(false);
  const voiceAutoPlayedRef = useRef(false);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    youtubeMusic.setStatusListener(setIsMusicPlaying);
    youtubeMusic.init(ytContainerRef.current);

    voiceNarration.setListener(setVoiceState);

    return () => {
      youtubeMusic.setStatusListener(null);
      voiceNarration.setListener(null);
      voiceNarration.setOnEnded(null);
    };
  }, []);

  useEffect(() => {
    autoScrollRef.current = isAutoScrolling;
  }, [isAutoScrolling]);

  useEffect(() => {
    isMusicPlayingRef.current = isMusicPlaying;
  }, [isMusicPlaying]);

  // Observe section visibility for smooth editorial reveal transitions
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal-section]');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-reveal-section');
            if (id) {
              setVisibleSections((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
              if (id === 'greeting' && hasOpened && !finaleFiredRef.current) {
                finaleFiredRef.current = true;
                triggerFireworkSalute(4);
              }
            }
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [replayKey, hasOpened]);

  // Trigger invitation voiceover 2s after Section 2 enters view without stopping auto-scroll
  useEffect(() => {
    if (!hasOpened) return;
    const messageEl = document.getElementById('invitation-message');
    if (!messageEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting &&
            !voiceAutoPlayedRef.current &&
            isMusicPlayingRef.current &&
            !voiceNarration.getPlaying()
          ) {
            voiceAutoPlayedRef.current = true;
            if (voiceDelayTimerRef.current !== null) {
              window.clearTimeout(voiceDelayTimerRef.current);
            }
            voiceDelayTimerRef.current = window.setTimeout(() => {
              voiceDelayTimerRef.current = null;
              if (isMusicPlayingRef.current && !voiceNarration.getPlaying()) {
                void voiceNarration.play();
              }
            }, 2000);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(messageEl);
    return () => {
      observer.disconnect();
      if (voiceDelayTimerRef.current !== null) {
        window.clearTimeout(voiceDelayTimerRef.current);
        voiceDelayTimerRef.current = null;
      }
    };
  }, [hasOpened, replayKey]);

  // Track vertical reading progress bar (compositor-only scaleX)
  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setScrollProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Continuous smooth vertical auto-scrolling loop with sub-pixel precision
  useEffect(() => {
    if (!isAutoScrolling) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsAutoScrolling(false);
      return;
    }

    scrollAccumulatorRef.current = window.scrollY;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (!autoScrollRef.current) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      scrollAccumulatorRef.current += AUTO_SCROLL_SPEED * dt;

      if (scrollAccumulatorRef.current >= maxScroll) {
        window.scrollTo({ top: maxScroll, behavior: 'auto' });
        setIsAutoScrolling(false);
        return;
      }

      window.scrollTo({ top: scrollAccumulatorRef.current, behavior: 'auto' });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isAutoScrolling]);

  // Pause auto-scroll gracefully whenever visitor scrolls manually
  useEffect(() => {
    if (!hasOpened) return;

    const pauseOnManual = () => {
      if (autoScrollRef.current) {
        setIsAutoScrolling(false);
      }
    };

    const pauseOnNavKey = (e: KeyboardEvent) => {
      const navKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];
      if (navKeys.includes(e.key) && autoScrollRef.current) {
        setIsAutoScrolling(false);
      }
    };

    window.addEventListener('wheel', pauseOnManual, { passive: true });
    window.addEventListener('touchmove', pauseOnManual, { passive: true });
    window.addEventListener('keydown', pauseOnNavKey);

    return () => {
      window.removeEventListener('wheel', pauseOnManual);
      window.removeEventListener('touchmove', pauseOnManual);
      window.removeEventListener('keydown', pauseOnNavKey);
    };
  }, [hasOpened]);

  // Cleanup timers and audio on unmount
  useEffect(() => {
    return () => {
      if (startTimerRef.current !== null) window.clearTimeout(startTimerRef.current);
      if (replayTimerRef.current !== null) window.clearTimeout(replayTimerRef.current);
      if (voiceDelayTimerRef.current !== null) window.clearTimeout(voiceDelayTimerRef.current);
      voiceNarration.destroy();
      youtubeMusic.destroy();
    };
  }, []);

  const handleUserStartMusic = useCallback((withMusic: boolean) => {
    voiceNarration.prime();
    if (withMusic) {
      youtubeMusic.start();
    }
  }, []);

  const handleOpenInvitation = useCallback((withMusic: boolean) => {
    setIsOpening(true);
    finaleFiredRef.current = false;
    voiceAutoPlayedRef.current = false;
    voiceNarration.prime();
    window.scrollTo({ top: 0, behavior: 'auto' });
    scrollAccumulatorRef.current = 0;

    if (withMusic && !youtubeMusic.getPlaying()) {
      youtubeMusic.start();
    }

    if (startTimerRef.current !== null) window.clearTimeout(startTimerRef.current);
    startTimerRef.current = window.setTimeout(() => {
      setHasOpened(true);
      setReplayKey((k) => k + 1);
      triggerFireworkSalute(4);
      replayTimerRef.current = window.setTimeout(() => {
        setIsAutoScrolling(true);
      }, 2400);
    }, 900);
  }, []);

  const handleToggleScroll = useCallback(() => {
    if (isAutoScrolling) {
      setIsAutoScrolling(false);
      return;
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 16) {
      finaleFiredRef.current = false;
      voiceAutoPlayedRef.current = false;
      voiceNarration.stop();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      scrollAccumulatorRef.current = 0;
      if (replayTimerRef.current !== null) window.clearTimeout(replayTimerRef.current);
      replayTimerRef.current = window.setTimeout(() => {
        setIsAutoScrolling(true);
      }, 650);
      return;
    }
    scrollAccumulatorRef.current = window.scrollY;
    setIsAutoScrolling(true);
  }, [isAutoScrolling]);

  const handleReplay = useCallback(() => {
    setIsAutoScrolling(false);
    setVisibleSections({});
    finaleFiredRef.current = false;
    voiceAutoPlayedRef.current = false;
    if (voiceDelayTimerRef.current !== null) {
      window.clearTimeout(voiceDelayTimerRef.current);
      voiceDelayTimerRef.current = null;
    }
    voiceNarration.stop();
    if (replayTimerRef.current !== null) window.clearTimeout(replayTimerRef.current);

    window.scrollTo({ top: 0, behavior: 'smooth' });
    scrollAccumulatorRef.current = 0;

    replayTimerRef.current = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setReplayKey((k) => k + 1);
      triggerFireworkSalute(3);
      replayTimerRef.current = window.setTimeout(() => {
        setIsAutoScrolling(true);
      }, 1900);
    }, 600);
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      if (voiceDelayTimerRef.current !== null) {
        window.clearTimeout(voiceDelayTimerRef.current);
        voiceDelayTimerRef.current = null;
      }
      voiceNarration.stop();
      youtubeMusic.stop();
    } else {
      voiceNarration.prime();
      youtubeMusic.start();
    }
  }, [isMusicPlaying]);

  const handleToggleVoice = useCallback(() => {
    if (voiceDelayTimerRef.current !== null) {
      window.clearTimeout(voiceDelayTimerRef.current);
      voiceDelayTimerRef.current = null;
    }
    if (voiceNarration.getPlaying()) {
      voiceNarration.stop();
      return;
    }
    voiceAutoPlayedRef.current = true;
    void voiceNarration.play();
  }, []);

  const handleScrollDownClick = useCallback(() => {
    const nextSection = document.getElementById('invitation-message');
    if (nextSection) {
      setIsAutoScrolling(false);
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSkyClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!hasOpened) return;
      const target = e.target as HTMLElement;
      if (target.closest('button, a')) return;
      triggerFireworkBurst(e.clientX, e.clientY);
    },
    [hasOpened]
  );

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#1A0408] text-[#FFF6E5]"
      onClick={handleSkyClick}
    >
      {/* Thin radiant gold reading progress line at top edge */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] bg-[#F5C542]/18"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#C98B17] via-[#FFF0A8] to-[#F5C542] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Continuous realistic falling snow, golden sparkles & celebratory fireworks */}
      <SnowAndSparkles />

      {/* Invisible pre-buffered YouTube background music player */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 -left-10 h-px w-px overflow-hidden opacity-[0.001]"
      >
        <div ref={ytContainerRef} />
      </div>

      {/* Glittering 3D Crimson Velvet & Gold Wax-Sealed Envelope Opening */}
      {!hasOpened && (
        <OpeningCurtain
          guestName={guestName}
          isOpening={isOpening}
          onUserStartMusic={handleUserStartMusic}
          onOpen={handleOpenInvitation}
        />
      )}

      <main className="relative z-10 w-full">
        {/* SECTION 1 – OPENING */}
        <section
          key={`hero-${replayKey}`}
          id="opening"
          className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-16 pb-10 text-center sm:pt-20 sm:pb-12"
        >
          {/* Full-bleed crimson & gold gala hall backdrop */}
          <div className="pointer-events-none absolute inset-0">
            <img
              src={HERO_DESKTOP_IMG}
              alt="Улаан алтан чимэглэлтэй хүндэтгэлийн танхим"
              referrerPolicy="no-referrer"
              className="hidden h-full w-full object-cover object-center opacity-56 md:block"
            />
            <img
              src={HERO_MOBILE_IMG}
              alt="Улаан алтан чимэглэлтэй гэрэлт гацуур мод"
              referrerPolicy="no-referrer"
              className="block h-full w-full object-cover object-center opacity-72 md:hidden"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(104,16,32,0.52)_0%,rgba(34,5,11,0.82)_58%,rgba(22,3,7,0.97)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1A0408] via-[#1A0408]/80 to-transparent" />
          </div>

          <HangingOrnaments />
          <FestiveTreeSilhouette side="left" />
          <FestiveTreeSilhouette side="right" />

          {/* Ornamental inner vertical hairline framing on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-12 left-1/2 hidden w-full max-w-5xl -translate-x-1/2 border-x border-[#F5C542]/14 lg:block"
          />

          {/* Central ceremonial opening content */}
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
            <div
              className="animate-hero-reveal animate-float-slow relative mb-5"
              style={{ animationDelay: '80ms' }}
            >
              <div
                aria-hidden="true"
                className="animate-halo-breathe absolute inset-0 -m-8 rounded-full bg-[#F5C542]/28 blur-3xl"
              />
              <CeremonialCrest className="relative h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36" />
            </div>

            {guestName && (
              <p
                className="animate-hero-reveal mb-3 text-sm tracking-[0.14em] text-[#FFE899] sm:text-base"
                style={{ fontFamily: 'var(--font-serif-body)', animationDelay: '180ms' }}
              >
                Эрхэм хүндэт {guestName} танд
              </p>
            )}

            <h1
              className="animate-hero-reveal text-gold-gradient gold-glow-text max-w-3xl text-balance px-2 py-2 text-5xl leading-[1.22] font-normal tracking-[0.01em] sm:text-6xl md:text-7xl"
              style={{ fontFamily: 'var(--font-script)', animationDelay: '260ms' }}
            >
              Хүндэтгэлийн Урилга
            </h1>

            {/* Calligraphic golden swoosh flourish echoing Monstay Regular */}
            <svg
              viewBox="0 0 280 24"
              fill="none"
              aria-hidden="true"
              className="animate-hero-reveal mx-auto mt-1 h-5 w-52 text-[#FFE28A] opacity-90 sm:w-64"
              style={{ animationDelay: '340ms' }}
            >
              <path
                d="M12 14C62 24 122 2 184 12C216 17 248 16 268 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="12" cy="14" r="2.2" fill="#FFF0A8" />
              <circle cx="268" cy="7" r="2.2" fill="#FFF0A8" />
            </svg>

            <p
              className="animate-hero-reveal text-gold-gradient gold-glow-text mt-3 text-xl font-semibold tracking-[0.28em] sm:text-2xl md:text-[28px]"
              style={{ fontFamily: 'var(--font-display)', animationDelay: '400ms' }}
            >
              WINTER MAGIC
            </p>

            <div
              className="animate-hero-reveal my-5 w-full max-w-sm"
              style={{ animationDelay: '480ms' }}
            >
              <GoldenDivider />
            </div>

            <p
              className="animate-hero-reveal ivory-glow-text max-w-xl text-balance text-lg font-medium tracking-[0.12em] text-[#FFF8EB] sm:text-xl md:text-2xl"
              style={{ fontFamily: 'var(--font-serif-body)', animationDelay: '560ms' }}
            >
              ХИЛИЙН ЦЭРГИЙН 0129 ДҮГЭЭР АНГИ
            </p>

            {/* Gentle downward scroll indicator in normal flow so it never overlaps text */}
            <button
              type="button"
              onClick={handleScrollDownClick}
              aria-label="Доош гүйлгэх"
              className="animate-chevron-bob relative z-10 mt-8 inline-flex cursor-pointer flex-col items-center gap-1.5 text-[#FFE28A]/90 transition-colors hover:text-[#FFF8D6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF0A8] sm:mt-10"
            >
              <span className="text-[11px] tracking-[0.18em]">УРИЛГА ҮЗЭХ</span>
              <ChevronDown className="h-5 w-5" />
            </button>
          </div>
        </section>

        {/* SECTION 2 – INVITATION MESSAGE */}
        <section
          id="invitation-message"
          data-reveal-section="message"
          className="relative flex w-full items-center justify-center overflow-hidden px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(122,20,38,0.46)_0%,rgba(28,4,9,0.94)_68%,#1A0408_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C542]/[0.09] blur-3xl"
          />

          <div
            className={`reveal-item relative z-10 w-full max-w-2xl ${
              visibleSections.message ? 'is-visible' : ''
            }`}
          >
            <div className="porcelain-card-surface porcelain-sharp-frame relative overflow-hidden rounded-sm px-7 py-14 text-center sm:px-14 sm:py-20">
              <PorcelainCorners />

              <p
                className="text-crimson-sharp mb-4 text-sm font-bold tracking-[0.28em] sm:text-base"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                WINTER MAGIC
              </p>

              <CrimsonGoldDivider className="relative mx-auto mb-9 max-w-[220px]" />

              <p
                className="relative mx-auto max-w-[50ch] text-balance text-lg leading-[1.98] font-medium text-[#6B0A1A] sm:text-xl sm:leading-[2.08] md:text-[22px]"
                style={{ fontFamily: 'var(--font-serif-body)' }}
              >
                <span
                  className={`transition-colors duration-500 ${
                    voiceState.isPlaying
                      ? voiceState.phraseIndex === 0
                        ? 'text-[#9C0B23] [text-shadow:0_0_16px_rgba(218,165,32,0.42)]'
                        : 'text-[#6B0A1A]/52'
                      : 'text-[#6B0A1A]'
                  }`}
                >
                  Эрхэм хүндэт офицер, ахлагч, ажилтан, алба хаагчид,{' '}
                </span>
                <span
                  className={`transition-colors duration-500 ${
                    voiceState.isPlaying
                      ? voiceState.phraseIndex === 1
                        ? 'text-[#9C0B23] [text-shadow:0_0_16px_rgba(218,165,32,0.42)]'
                        : 'text-[#6B0A1A]/52'
                      : 'text-[#6B0A1A]'
                  }`}
                >
                  ахмад хилчид, зочид төлөөлөгч та бүхнийг улиран одож буй хуучин оноо үдэж,{' '}
                </span>
                <span
                  className={`transition-colors duration-500 ${
                    voiceState.isPlaying
                      ? voiceState.phraseIndex === 2
                        ? 'text-[#9C0B23] [text-shadow:0_0_16px_rgba(218,165,32,0.42)]'
                        : 'text-[#6B0A1A]/52'
                      : 'text-[#6B0A1A]'
                  }`}
                >
                  ирж буй шинэ оноо баяр хөөр, амжилт бүтээлээр дүүрэн угтах баярын цэнгүүнд
                  хүрэлцэн ирэхийг урьж байна.
                </span>
              </p>

              {/* Subtle voice narration progress track & replay control */}
              <div className="relative mx-auto mt-8 flex max-w-xs flex-col items-center gap-3">
                <div
                  aria-hidden="true"
                  className={`h-[2px] w-full overflow-hidden rounded-full bg-[#C9931A]/20 transition-opacity duration-300 ${
                    voiceState.isPlaying ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div
                    className="h-full origin-left bg-gradient-to-r from-[#A8142C] via-[#E5B22A] to-[#A8142C] transition-transform duration-150 ease-linear"
                    style={{ transform: `scaleX(${voiceState.progress})` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleToggleVoice}
                  aria-label={voiceState.isPlaying ? 'Урилгын дууг зогсоох' : 'Урилгыг дуутай сонсох'}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border px-4 py-2 text-xs font-semibold tracking-[0.12em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B81631] ${
                    voiceState.isPlaying
                      ? 'border-[#B81631] bg-[#8E0F24] text-[#FFF4CC] shadow-[0_6px_20px_rgba(142,15,36,0.28)]'
                      : 'border-[#C9931A]/65 bg-white text-[#7A0E20] hover:border-[#B81631] hover:bg-[#FFF9E8]'
                  }`}
                >
                  {voiceState.isPlaying ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5 shrink-0" />
                      <span>Дуу зогсоох</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#B81631]" />
                      <span>Урилга сонсох</span>
                    </>
                  )}
                </button>
              </div>

              <CrimsonGoldDivider className="relative mx-auto mt-8 max-w-[220px]" />
            </div>
          </div>
        </section>

        {/* SECTION 3 – EVENT DETAILS + COUNTDOWN DIRECTLY BELOW LOCATION */}
        <section
          id="event-details"
          data-reveal-section="details"
          className="relative flex min-h-[78svh] w-full items-center justify-center overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="pointer-events-none absolute inset-0">
            <img
              src={HERO_MOBILE_IMG}
              alt="Гэрэлт чимэглэл бүхий гацуурын мөчир"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-bottom opacity-26"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0408] via-[#2F060E]/82 to-[#1A0408]" />
          </div>

          <div className="relative z-10 w-full max-w-3xl">
            <div
              className={`reveal-item mb-11 text-center ${
                visibleSections.details ? 'is-visible' : ''
              }`}
            >
              <p className="mb-3 text-xs font-medium tracking-[0.24em] text-[#FFE28A] sm:text-[13px]">
                АРГА ХЭМЖЭЭНИЙ МЭДЭЭЛЭЛ
              </p>
              <h2
                className="text-gold-gradient gold-glow-text text-balance text-3xl font-semibold tracking-[0.04em] sm:text-4xl md:text-[44px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Баярын цэнгүүний тов
              </h2>
              <GoldenDivider className="mx-auto mt-5 max-w-[240px]" />
            </div>

            <div
              className={`reveal-item reveal-delay-1 porcelain-card-surface porcelain-sharp-frame relative overflow-hidden rounded-sm px-6 py-11 sm:px-10 sm:py-14 ${
                visibleSections.details ? 'is-visible' : ''
              }`}
            >
              <PorcelainCorners />

              <dl className="relative grid grid-cols-1 divide-y divide-[#C9931A]/35 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="flex flex-col items-center gap-3.5 px-4 py-8 text-center sm:py-3">
                  <div className="ruby-gold-medallion flex h-16 w-16 items-center justify-center rounded-full text-[#FFF0A8]">
                    <CalendarDays className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div className="flex flex-col items-center">
                    <dt className="mb-1 text-xs font-bold tracking-[0.2em] text-[#B81631]">
                      Огноо:
                    </dt>
                    <dd
                      className="text-crimson-sharp text-3xl font-bold tracking-[0.01em] sm:text-[30px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {EVENT_DATE_TEXT}
                    </dd>
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-[2px] w-12 bg-gradient-to-r from-[#A8142C] via-[#E5B22A] to-[#A8142C]"
                    />
                  </div>
                </div>

                <div className="flex flex-col items-center gap-3.5 px-4 py-8 text-center sm:py-3">
                  <div className="ruby-gold-medallion flex h-16 w-16 items-center justify-center rounded-full text-[#FFF0A8]">
                    <Clock className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div className="flex flex-col items-center">
                    <dt className="mb-1 text-xs font-bold tracking-[0.2em] text-[#B81631]">
                      Цаг:
                    </dt>
                    <dd
                      className="text-crimson-sharp text-3xl font-bold tracking-[0.02em] sm:text-[30px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {EVENT_TIME_TEXT}
                    </dd>
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-[2px] w-12 bg-gradient-to-r from-[#A8142C] via-[#E5B22A] to-[#A8142C]"
                    />
                  </div>
                </div>

                <div className="flex flex-col items-center gap-3.5 px-4 py-8 text-center sm:py-3">
                  <div className="ruby-gold-medallion flex h-16 w-16 items-center justify-center rounded-full text-[#FFF0A8]">
                    <MapPin className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div className="flex flex-col items-center">
                    <dt className="mb-1 text-xs font-bold tracking-[0.2em] text-[#B81631]">
                      Байршил:
                    </dt>
                    <dd
                      className="text-crimson-sharp text-3xl font-bold tracking-[0.01em] sm:text-[30px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {EVENT_LOCATION_TEXT}
                    </dd>
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-[2px] w-12 bg-gradient-to-r from-[#A8142C] via-[#E5B22A] to-[#A8142C]"
                    />
                  </div>
                </div>
              </dl>
            </div>

            {/* Countdown placed directly below Location / Event Details */}
            <div
              className={`reveal-item reveal-delay-2 mx-auto max-w-xl ${
                visibleSections.details ? 'is-visible' : ''
              }`}
            >
              <CountdownTimer targetDateIso={EVENT_TARGET_ISO} />
            </div>
          </div>
        </section>

        {/* PROGRAM TIMELINE */}
        <section
          id="program"
          data-reveal-section="program"
          className="relative w-full px-5 py-16 sm:px-8 sm:py-24"
        >
          <div
            className={`reveal-item relative z-10 mx-auto max-w-2xl ${
              visibleSections.program ? 'is-visible' : ''
            }`}
          >
            <ProgramTimeline />
          </div>
        </section>

        {/* INTERACTIVE NEW YEAR BLESSING CARD DRAW */}
        <section
          id="blessing-draw"
          data-reveal-section="fortune"
          className="relative w-full px-5 py-16 sm:px-8 sm:py-24"
        >
          <div
            className={`reveal-item relative z-10 mx-auto max-w-3xl ${
              visibleSections.fortune ? 'is-visible' : ''
            }`}
          >
            <FortuneBlessingDraw />
          </div>
        </section>

        {/* SECTION 4 – FINAL GREETING */}
        <section
          id="final-greeting"
          data-reveal-section="greeting"
          className="relative flex min-h-[96svh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-36 text-center sm:px-8 sm:pt-32 sm:pb-40"
        >
          <div className="pointer-events-none absolute inset-0">
            <img
              src={FOOTER_ORNAMENTS_IMG}
              alt="Улаан ба алтан тоглоомтой гацуурын мөчир"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-bottom opacity-72"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0408] via-[#2B060D]/76 to-[#180307]/45" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#160307]/90 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <div
              className={`reveal-item mx-auto mb-7 flex justify-center ${
                visibleSections.greeting ? 'is-visible' : ''
              }`}
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="animate-halo-breathe absolute inset-0 -m-6 rounded-full bg-[#F5C542]/26 blur-2xl"
                />
                <CeremonialCrest className="relative h-20 w-20 sm:h-24 sm:w-24" />
              </div>
            </div>

            <div
              className={`reveal-item reveal-delay-1 ${
                visibleSections.greeting ? 'is-visible' : ''
              }`}
            >
              <p
                className="gold-glow-text mx-auto space-y-2 text-balance text-2xl leading-[1.72] font-medium text-[#FFF6DC] sm:text-3xl sm:leading-[1.74] md:text-[35px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span className="block">Угтан ирж буй шинэ ондоо</span>
                <span className="block">Эрүүл энх, аз жаргалтай,</span>
                <span className="block">Амжилт бүтээлээр арвин,</span>
                <span className="block">Эх орон, элгэн олондоо</span>
                <span className="block">Эрхэм үйлсээрээ манлайлахын</span>
                <span className="text-gold-gradient mt-2 block font-semibold">
                  Өлзийтэй ерөөлийг өргөн дэвшүүлье!
                </span>
              </p>
            </div>

            <div
              className={`reveal-item reveal-delay-2 my-10 ${
                visibleSections.greeting ? 'is-visible' : ''
              }`}
            >
              <GoldenDivider className="mx-auto max-w-xs" />
            </div>

            <div
              className={`reveal-item reveal-delay-3 mb-9 ${
                visibleSections.greeting ? 'is-visible' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => triggerFireworkSalute(5)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#FFE58F]/65 bg-[#360710]/82 px-6 py-2.5 text-xs font-medium tracking-[0.08em] text-[#FFF0A8] shadow-[0_0_26px_rgba(245,197,66,0.28)] backdrop-blur-sm transition-all hover:scale-[1.03] hover:bg-[#F5C542]/24 whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Баярын салют буудуулах</span>
              </button>
            </div>

            <footer
              className={`reveal-item reveal-delay-4 ${
                visibleSections.greeting ? 'is-visible' : ''
              }`}
            >
              <p
                className="ivory-glow-text text-lg font-semibold tracking-[0.12em] text-[#FFFFFF] sm:text-xl md:text-2xl"
                style={{ fontFamily: 'var(--font-serif-body)' }}
              >
                ХИЛИЙН ЦЭРГИЙН 0129 ДҮГЭЭР АНГИ
              </p>
            </footer>
          </div>
        </section>
      </main>

      {/* Compact floating control dock (visible once invitation opens) */}
      {hasOpened && (
        <ControlBar
          isAutoScrolling={isAutoScrolling}
          isMusicPlaying={isMusicPlaying}
          onToggleScroll={handleToggleScroll}
          onReplay={handleReplay}
          onToggleMusic={handleToggleMusic}
        />
      )}
    </div>
  );
}
