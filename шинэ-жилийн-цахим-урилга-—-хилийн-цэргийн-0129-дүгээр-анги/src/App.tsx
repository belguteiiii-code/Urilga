/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronDown, Clock, MapPin, Sparkles } from 'lucide-react';
import { christmasMusic } from './audio/christmasMusic';
import { ControlBar } from './components/ControlBar';
import { CountdownTimer } from './components/CountdownTimer';
import { FortuneBlessingDraw } from './components/FortuneBlessingDraw';
import { OpeningCurtain } from './components/OpeningCurtain';
import {
  CeremonialCrest,
  FestiveTreeSilhouette,
  FrameCorners,
  GoldenDivider,
  HangingOrnaments,
} from './components/Ornaments';
import { ProgramTimeline } from './components/ProgramTimeline';
import {
  SnowAndSparkles,
  triggerFireworkBurst,
  triggerFireworkSalute,
} from './components/SnowAndSparkles';

const HERO_DESKTOP_IMG = '/src/assets/images/midnight_gala_hall_1798012043427.jpg';
const HERO_MOBILE_IMG = '/src/assets/images/ceremonial_pine_frame_1798012040827.jpg';
const FOOTER_ORNAMENTS_IMG = '/src/assets/images/winter_ornament_stilllife_1798012043030.jpg';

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

  const autoScrollRef = useRef(false);
  const scrollAccumulatorRef = useRef(0);
  const startTimerRef = useRef<number | null>(null);
  const replayTimerRef = useRef<number | null>(null);
  const finaleFiredRef = useRef(false);

  useEffect(() => {
    autoScrollRef.current = isAutoScrolling;
  }, [isAutoScrolling]);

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
      christmasMusic.stop();
    };
  }, []);

  const handleOpenInvitation = useCallback((withMusic: boolean) => {
    setIsOpening(true);
    finaleFiredRef.current = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
    scrollAccumulatorRef.current = 0;

    if (withMusic) {
      void christmasMusic.start().then(() => {
        setIsMusicPlaying(true);
      });
    }

    if (startTimerRef.current !== null) window.clearTimeout(startTimerRef.current);
    startTimerRef.current = window.setTimeout(() => {
      setHasOpened(true);
      setReplayKey((k) => k + 1);
      triggerFireworkSalute(3);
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

  const handleToggleMusic = useCallback(async () => {
    if (isMusicPlaying) {
      christmasMusic.stop();
      setIsMusicPlaying(false);
    } else {
      await christmasMusic.start();
      setIsMusicPlaying(true);
    }
  }, [isMusicPlaying]);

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
      className="relative min-h-screen overflow-x-hidden bg-[#040A18] text-[#F1F5FB]"
      onClick={handleSkyClick}
    >
      {/* Thin golden reading progress line at top edge */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] bg-[#E5C168]/15"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#B88B32] via-[#FBE8A6] to-[#E5C168] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Continuous realistic falling snow, golden sparkles & celebratory fireworks */}
      <SnowAndSparkles />

      {/* 3D Gold Wax-Sealed Envelope Opening Experience */}
      {!hasOpened && (
        <OpeningCurtain
          guestName={guestName}
          isOpening={isOpening}
          onOpen={handleOpenInvitation}
        />
      )}

      <main className="relative z-10 w-full">
        {/* SECTION 1 – OPENING */}
        <section
          key={`hero-${replayKey}`}
          id="opening"
          className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 py-20 text-center"
        >
          {/* Full-bleed festive hall backdrop with refined cinematic scrim */}
          <div className="pointer-events-none absolute inset-0">
            <img
              src={HERO_DESKTOP_IMG}
              alt="Алтан гэрэлтэй гацуур мод бүхий хүндэтгэлийн танхим"
              referrerPolicy="no-referrer"
              className="hidden h-full w-full object-cover object-center opacity-58 md:block"
            />
            <img
              src={HERO_MOBILE_IMG}
              alt="Цас бударсан шөнийн гэрэлт гацуур мод"
              referrerPolicy="no-referrer"
              className="block h-full w-full object-cover object-center opacity-72 md:hidden"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,28,66,0.48)_0%,rgba(4,10,24,0.82)_58%,rgba(3,8,20,0.97)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#040A18] via-[#040A18]/80 to-transparent" />
          </div>

          <HangingOrnaments />
          <FestiveTreeSilhouette side="left" />
          <FestiveTreeSilhouette side="right" />

          {/* Ornamental inner vertical hairline framing on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-12 left-1/2 hidden w-full max-w-5xl -translate-x-1/2 border-x border-[#E5C168]/10 lg:block"
          />

          {/* Central ceremonial opening content */}
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
            <div
              className="animate-hero-reveal mb-5 flex items-center gap-3 text-[11px] font-medium tracking-[0.26em] text-[#F5D98B] sm:text-xs"
              style={{ animationDelay: '40ms' }}
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E5C168]/75" aria-hidden="true" />
              <span>ХҮНДЭТГЭЛИЙН УРИЛГА</span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E5C168]/75" aria-hidden="true" />
            </div>

            <div
              className="animate-hero-reveal animate-float-slow relative mb-6"
              style={{ animationDelay: '100ms' }}
            >
              <div
                aria-hidden="true"
                className="animate-halo-breathe absolute inset-0 -m-8 rounded-full bg-[#E5C168]/24 blur-3xl"
              />
              <CeremonialCrest className="relative h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32" />
            </div>

            {guestName && (
              <p
                className="animate-hero-reveal mb-3 text-sm tracking-[0.14em] text-[#FBE8A6] sm:text-base"
                style={{ fontFamily: 'var(--font-serif-body)', animationDelay: '180ms' }}
              >
                Эрхэм хүндэт {guestName} танд
              </p>
            )}

            <h1
              className="animate-hero-reveal text-gold-gradient gold-glow-text max-w-2xl text-balance text-4xl leading-[1.14] font-semibold tracking-[0.04em] sm:text-5xl md:text-6xl"
              style={{ fontFamily: 'var(--font-display)', animationDelay: '260ms' }}
            >
              ШИНЭ ЖИЛИЙН БАЯРЫН МЭНД ХҮРГЭЕ!
            </h1>

            <div
              className="animate-hero-reveal my-7 w-full max-w-sm"
              style={{ animationDelay: '400ms' }}
            >
              <GoldenDivider />
            </div>

            <p
              className="animate-hero-reveal silver-glow-text max-w-xl text-balance text-lg font-medium tracking-[0.11em] text-[#F4F8FE] sm:text-xl md:text-2xl"
              style={{ fontFamily: 'var(--font-serif-body)', animationDelay: '520ms' }}
            >
              ХИЛИЙН ЦЭРГИЙН 0129 ДҮГЭЭР АНГИ
            </p>

            <div className="animate-hero-reveal w-full" style={{ animationDelay: '660ms' }}>
              <CountdownTimer targetDateIso={EVENT_TARGET_ISO} />
            </div>
          </div>

          {/* Gentle downward scroll indicator */}
          <button
            type="button"
            onClick={handleScrollDownClick}
            aria-label="Доош гүйлгэх"
            className="animate-chevron-bob absolute bottom-20 z-10 inline-flex cursor-pointer flex-col items-center gap-1.5 text-[#E5C168]/88 transition-colors hover:text-[#FFF4C7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBE8A6] sm:bottom-24"
          >
            <span className="text-[11px] tracking-[0.18em]">УРИЛГА ҮЗЭХ</span>
            <ChevronDown className="h-5 w-5" />
          </button>
        </section>

        {/* SECTION 2 – INVITATION MESSAGE */}
        <section
          id="invitation-message"
          data-reveal-section="message"
          className="relative flex min-h-[74svh] w-full items-center justify-center overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(21,54,117,0.44)_0%,rgba(4,10,24,0.94)_68%,#040A18_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5C168]/[0.07] blur-3xl"
          />

          <div
            className={`reveal-item relative z-10 w-full max-w-2xl ${
              visibleSections.message ? 'is-visible' : ''
            }`}
          >
            <div className="invitation-card-surface invitation-foil-frame relative overflow-hidden rounded-sm px-7 py-14 text-center sm:px-14 sm:py-20">
              <FrameCorners />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-52 w-72 -translate-x-1/2 rounded-full bg-[#E5C168]/12 blur-3xl"
              />

              <p className="relative mb-4 text-xs font-medium tracking-[0.26em] text-[#E5C168] sm:text-[13px]">
                БАЯРЫН УРИЛГА
              </p>

              <GoldenDivider className="relative mx-auto mb-9 max-w-[210px]" />

              <p
                className="silver-glow-text relative mx-auto max-w-[50ch] text-balance text-lg leading-[1.98] font-normal text-[#F4F8FE] sm:text-xl sm:leading-[2.08] md:text-[23px]"
                style={{ fontFamily: 'var(--font-serif-body)' }}
              >
                Эрхэм хүндэт бие бүрэлдэхүүн, ахмад буурлууд, зочид та бүхнийг улиран одож буй оноо
                үдэж, угтан ирж буй шинэ оноо баяр хөөр, амжилт бүтээлээр дүүрэн угтах шинэ жилийн
                баярын цэнгүүнд хүрэлцэн ирэхийг урьж байна.
              </p>

              <GoldenDivider className="relative mx-auto mt-10 max-w-[210px]" />
            </div>
          </div>
        </section>

        {/* SECTION 3 – EVENT DETAILS (Engraved 3-Column Triptych) */}
        <section
          id="event-details"
          data-reveal-section="details"
          className="relative flex min-h-[72svh] w-full items-center justify-center overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="pointer-events-none absolute inset-0">
            <img
              src={HERO_MOBILE_IMG}
              alt="Гэрэлт чимэглэл бүхий гацуурын мөчир"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-bottom opacity-24"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#040A18] via-[#06132E]/84 to-[#040A18]" />
          </div>

          <div className="relative z-10 w-full max-w-3xl">
            <div
              className={`reveal-item mb-11 text-center ${
                visibleSections.details ? 'is-visible' : ''
              }`}
            >
              <p className="mb-3 text-xs font-medium tracking-[0.24em] text-[#E5C168]/92 sm:text-[13px]">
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
              className={`reveal-item reveal-delay-1 invitation-card-surface invitation-foil-frame relative overflow-hidden rounded-sm px-6 py-10 sm:px-10 sm:py-14 ${
                visibleSections.details ? 'is-visible' : ''
              }`}
            >
              <FrameCorners />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-52 w-80 -translate-x-1/2 rounded-full bg-[#E5C168]/10 blur-3xl"
              />

              <dl className="relative grid grid-cols-1 divide-y divide-[#E5C168]/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="flex flex-col items-center gap-4 px-4 py-8 text-center sm:py-4">
                  <div className="ceremonial-medallion flex h-16 w-16 items-center justify-center rounded-full text-[#FBE8A6]">
                    <CalendarDays className="h-7 w-7" strokeWidth={1.55} />
                  </div>
                  <div>
                    <dt className="mb-1.5 text-xs font-medium tracking-[0.2em] text-[#E5C168]">
                      Огноо:
                    </dt>
                    <dd
                      className="text-gold-gradient gold-glow-text text-2xl font-semibold tabular-nums sm:text-[26px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {EVENT_DATE_TEXT}
                    </dd>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-4 px-4 py-8 text-center sm:py-4">
                  <div className="ceremonial-medallion flex h-16 w-16 items-center justify-center rounded-full text-[#FBE8A6]">
                    <Clock className="h-7 w-7" strokeWidth={1.55} />
                  </div>
                  <div>
                    <dt className="mb-1.5 text-xs font-medium tracking-[0.2em] text-[#E5C168]">
                      Цаг:
                    </dt>
                    <dd
                      className="text-gold-gradient gold-glow-text text-2xl font-semibold tabular-nums sm:text-[26px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {EVENT_TIME_TEXT}
                    </dd>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-4 px-4 py-8 text-center sm:py-4">
                  <div className="ceremonial-medallion flex h-16 w-16 items-center justify-center rounded-full text-[#FBE8A6]">
                    <MapPin className="h-7 w-7" strokeWidth={1.55} />
                  </div>
                  <div>
                    <dt className="mb-1.5 text-xs font-medium tracking-[0.2em] text-[#E5C168]">
                      Байршил:
                    </dt>
                    <dd
                      className="text-gold-gradient gold-glow-text text-2xl font-semibold sm:text-[26px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {EVENT_LOCATION_TEXT}
                    </dd>
                  </div>
                </div>
              </dl>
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
              alt="Алтан ба мөнгөн тоглоомтой гацуурын мөчир"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-bottom opacity-68"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#040A18] via-[#051026]/80 to-[#030816]/52" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030816]/92 to-transparent" />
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
                  className="animate-halo-breathe absolute inset-0 -m-6 rounded-full bg-[#E5C168]/20 blur-2xl"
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
                className="gold-glow-text mx-auto space-y-2 text-balance text-2xl leading-[1.72] font-medium text-[#FAF1D0] sm:text-3xl sm:leading-[1.74] md:text-[35px]"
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
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#FBE8A6]/58 bg-[#081938]/78 px-6 py-2.5 text-xs font-medium tracking-[0.08em] text-[#FBE8A6] shadow-[0_0_26px_rgba(229,193,104,0.22)] backdrop-blur-sm transition-all hover:scale-[1.03] hover:bg-[#E5C168]/20 whitespace-nowrap"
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
                className="silver-glow-text text-lg font-semibold tracking-[0.12em] text-[#FFFFFF] sm:text-xl md:text-2xl"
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
          onToggleMusic={() => void handleToggleMusic()}
        />
      )}
    </div>
  );
}
