import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CeremonialCrest, GoldenDivider, HangingOrnaments, UNIT_LOGO_SRC } from './Ornaments';
import { triggerFireworkBurst, triggerFireworkSalute } from './SnowAndSparkles';

interface OpeningCurtainProps {
  guestName?: string;
  isOpening: boolean;
  onUserStartMusic?: (withMusic: boolean) => void;
  onOpen: (withMusic: boolean) => void;
}

const COVER_IMAGE_DESKTOP = '/src/assets/images/crimson_gala_hall_1798016010382.jpg';
const COVER_IMAGE_MOBILE = '/src/assets/images/crimson_pine_frame_1798016011363.jpg';

const GLITTER_STARS = [
  { top: '-10%', left: '8%', size: 20, delay: '0s' },
  { top: '6%', left: '-6%', size: 14, delay: '0.7s' },
  { top: '-12%', right: '14%', size: 24, delay: '0.35s' },
  { top: '24%', right: '-7%', size: 16, delay: '1.15s' },
  { bottom: '8%', left: '-5%', size: 18, delay: '0.9s' },
  { bottom: '-10%', left: '22%', size: 14, delay: '1.5s' },
  { bottom: '-8%', right: '10%', size: 22, delay: '0.5s' },
  { top: '52%', left: '12%', size: 12, delay: '1.25s' },
  { top: '46%', right: '14%', size: 13, delay: '0.2s' },
];

function GlitterStar({
  size,
  delay,
  style,
}: {
  size: number;
  delay: string;
  style: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="animate-glitter pointer-events-none absolute z-40 drop-shadow-[0_0_8px_rgba(255,224,112,0.95)]"
      style={{ ...style, animationDelay: delay }}
    >
      <path
        d="M12 1L14.2 9.2L22.5 12L14.2 14.8L12 23L9.8 14.8L1.5 12L9.8 9.2L12 1Z"
        fill="#FFF3B8"
      />
    </svg>
  );
}

export function OpeningCurtain({
  guestName,
  isOpening,
  onUserStartMusic,
  onOpen,
}: OpeningCurtainProps) {
  const [flapOpen, setFlapOpen] = useState(false);
  const [letterRising, setLetterRising] = useState(false);

  const startEnvelopeSequence = (withMusic: boolean) => {
    if (flapOpen || isOpening) return;
    setFlapOpen(true);
    onUserStartMusic?.(withMusic);

    // Dazzling multi-point golden spark burst around wax seal
    triggerFireworkBurst(window.innerWidth * 0.5, window.innerHeight * 0.48);
    window.setTimeout(() => triggerFireworkSalute(3), 260);

    window.setTimeout(() => {
      setLetterRising(true);
    }, 420);

    window.setTimeout(() => {
      onOpen(withMusic);
    }, 1020);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 transition-opacity duration-1000 ${
        isOpening ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Шинэ жилийн цахим урилгын дугтуй нээх"
    >
      {/* Split deep crimson velvet curtain panels */}
      <div
        className={`fixed inset-y-0 left-0 w-1/2 bg-[#160307] transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpening ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      <div
        className={`fixed inset-y-0 right-0 w-1/2 bg-[#160307] transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpening ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      {/* Ambient festive crimson & gold backdrop */}
      <div className="pointer-events-none fixed inset-0">
        <img
          src={COVER_IMAGE_DESKTOP}
          alt="Баярын чимэглэлтэй улаан алтан танхим"
          referrerPolicy="no-referrer"
          className="hidden h-full w-full object-cover opacity-38 md:block"
        />
        <img
          src={COVER_IMAGE_MOBILE}
          alt="Гэрэлт гацуур мод, улаан алтан чимэглэл"
          referrerPolicy="no-referrer"
          className="block h-full w-full object-cover opacity-48 md:hidden"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(116,18,35,0.48)_0%,rgba(32,5,10,0.86)_62%,rgba(16,2,5,0.97)_100%)]" />
      </div>

      <HangingOrnaments />

      {/* Header greeting above envelope */}
      <div
        className={`relative z-20 mb-8 text-center transition-all duration-700 sm:mb-10 ${
          letterRising ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <p
          className="text-gold-gradient gold-glow-text mb-2 py-1 text-3xl leading-[1.22] font-normal tracking-[0.02em] sm:text-4xl"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Хүндэтгэлийн Урилга
        </p>
        <p
          className="mb-1 text-xs font-semibold tracking-[0.28em] text-[#FFE899] sm:text-sm"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          WINTER MAGIC
        </p>
        {guestName ? (
          <p
            className="ivory-glow-text text-base font-medium tracking-[0.06em] text-[#FFF6E5] sm:text-lg"
            style={{ fontFamily: 'var(--font-serif-body)' }}
          >
            Эрхэм хүндэт <span className="text-[#FFE484]">{guestName}</span> танд
          </p>
        ) : (
          <p
            className="ivory-glow-text text-xs font-medium tracking-[0.14em] text-[#FFE8BC]/90 sm:text-sm"
            style={{ fontFamily: 'var(--font-serif-body)' }}
          >
            ХИЛИЙН ЦЭРГИЙН 0129 ДҮГЭЭР АНГИ
          </p>
        )}
      </div>

      {/* Glittering Interactive 3D Crimson & Gold Envelope */}
      <div
        className={`perspective-1200 relative z-20 w-full max-w-[360px] transition-all duration-700 sm:max-w-[440px] ${
          isOpening ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="relative mx-auto aspect-[1.46/1] w-full">
          {/* Twinkling glitter stars orbiting the envelope */}
          {GLITTER_STARS.map((star, idx) => (
            <GlitterStar
              key={idx}
              size={star.size}
              delay={star.delay}
              style={{
                top: star.top,
                bottom: star.bottom,
                left: star.left,
                right: star.right,
              }}
            />
          ))}

          {/* Outer warm radiant golden aura */}
          <div
            aria-hidden="true"
            className="animate-halo-breathe pointer-events-none absolute -inset-6 rounded-sm bg-[#F5C542]/24 blur-3xl"
          />

          {/* Envelope back plate (metallic gold interior) */}
          <div className="absolute inset-0 rounded-sm border border-[#FFF2B8]/85 bg-gradient-to-b from-[#9E6A0C] to-[#5E3B04] shadow-[0_32px_92px_rgba(8,0,2,0.88)]" />

          {/* Radiant light burst glowing out from inside when flap opens */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-6 top-2 h-28 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,244,186,0.92)_0%,rgba(245,197,66,0.35)_50%,transparent_75%)] blur-xl transition-opacity duration-700 ${
              flapOpen ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Rising engraved inner invitation card */}
          <div
            className={`envelope-letter absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center overflow-hidden rounded-sm border-2 border-[#FFE38A]/85 bg-gradient-to-b from-[#7A1426] via-[#4D0B17] to-[#2B050C] px-4 py-5 text-center shadow-[0_14px_40px_rgba(12,1,3,0.78)] ${
              letterRising ? 'is-rising' : ''
            }`}
          >
            <div
              aria-hidden="true"
              className="animate-foil-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFF5C4]/25 to-transparent"
            />
            <CeremonialCrest className="mb-2 h-11 w-11 sm:h-12 sm:w-12" />
            <p
              className="text-gold-gradient gold-glow-text py-0.5 text-xl leading-[1.2] font-normal tracking-[0.02em] sm:text-2xl"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              Хүндэтгэлийн Урилга
            </p>
            <p
              className="mt-0.5 text-[10px] font-semibold tracking-[0.26em] text-[#FFE899] sm:text-[11px]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              WINTER MAGIC
            </p>
            <GoldenDivider className="mx-auto my-2 max-w-[140px]" />
            <p
              className="text-[10px] font-medium tracking-[0.12em] text-[#FFF0CE] sm:text-[11px]"
              style={{ fontFamily: 'var(--font-serif-body)' }}
            >
              ХИЛИЙН ЦЭРГИЙН 0129 ДҮГЭЭР АНГИ
            </p>
          </div>

          {/* Folded radiant yellow-gold pocket triangles with embossed bronze-gold seams */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-sm">
            <svg
              viewBox="0 0 440 300"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="envGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFE583" />
                  <stop offset="52%" stopColor="#E6B22A" />
                  <stop offset="100%" stopColor="#B87F12" />
                </linearGradient>
                <linearGradient id="envGoldRight" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFEA96" />
                  <stop offset="52%" stopColor="#DDA622" />
                  <stop offset="100%" stopColor="#AE760E" />
                </linearGradient>
                <linearGradient id="envGoldBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFE27A" />
                  <stop offset="55%" stopColor="#E4AD26" />
                  <stop offset="100%" stopColor="#A66D0D" />
                </linearGradient>
              </defs>
              <polygon points="0,0 220,162 0,300" fill="url(#envGoldLeft)" stroke="#FFF5C4" strokeOpacity="0.65" strokeWidth="1.2" />
              <polygon points="440,0 220,162 440,300" fill="url(#envGoldRight)" stroke="#FFF5C4" strokeOpacity="0.65" strokeWidth="1.2" />
              <polygon points="0,300 220,142 440,300" fill="url(#envGoldBottom)" stroke="#8F5B08" strokeOpacity="0.45" strokeWidth="1.4" />
              <polygon points="18,292 220,156 422,292" fill="none" stroke="#FFF9D9" strokeOpacity="0.52" strokeWidth="0.95" />
            </svg>

            {/* Continuous glittering diagonal white-gold sheen sweeping across envelope */}
            <div
              aria-hidden="true"
              className="animate-foil-sweep absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-transparent via-[#FFFFFF]/42 to-transparent"
            />
          </div>

          {/* Animated 3D top metallic yellow-gold envelope flap */}
          <div
            className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[58%] ${
              flapOpen ? 'is-open z-0' : 'z-30'
            }`}
          >
            <svg
              viewBox="0 0 440 175"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[0_12px_20px_rgba(74,40,3,0.42)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="envGoldTopFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFF2B3" />
                  <stop offset="48%" stopColor="#F5C33A" />
                  <stop offset="100%" stopColor="#C48614" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 440,0 220,172"
                fill="url(#envGoldTopFlap)"
                stroke="#8F5B08"
                strokeOpacity="0.48"
                strokeWidth="1.5"
              />
              <polygon
                points="20,9 420,9 220,157"
                fill="none"
                stroke="#FFFCE6"
                strokeOpacity="0.65"
                strokeWidth="1.1"
              />
            </svg>
          </div>

          {/* Spinning faint starlight ring behind red wax seal */}
          {!flapOpen && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[55%] left-1/2 z-30 h-32 w-32 -translate-x-1/2 -translate-y-1/2 sm:h-36 sm:w-36"
            >
              <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full opacity-80">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#9E0F26"
                  strokeWidth="1.1"
                  strokeDasharray="3 8"
                />
                <circle cx="60" cy="8" r="2.2" fill="#FFF7CC" />
                <circle cx="112" cy="60" r="2.2" fill="#FFF7CC" />
                <circle cx="60" cy="112" r="2.2" fill="#FFF7CC" />
                <circle cx="8" cy="60" r="2.2" fill="#FFF7CC" />
              </svg>
            </div>
          )}

          {/* Clickable Sculpted Crimson-Red Stamped Wax Seal with official 0129 emblem */}
          <button
            type="button"
            onClick={() => startEnvelopeSequence(true)}
            aria-label="Улаан лацтай дугтуйг нээж урилга үзэх"
            className={`group absolute top-[55%] left-1/2 z-40 flex h-[96px] w-[96px] cursor-pointer items-center justify-center rounded-full bg-transparent transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF0A8] sm:h-[108px] sm:w-[108px] ${
              flapOpen
                ? 'pointer-events-none scale-125 opacity-0 -translate-x-1/2 -translate-y-1/2'
                : 'animate-seal-pulse hover:scale-110'
            }`}
          >
            {/* Organic pressed red sealing wax silhouette SVG */}
            <svg viewBox="0 0 110 110" className="h-full w-full drop-shadow-[0_6px_12px_rgba(32,2,8,0.55)]" aria-hidden="true">
              <defs>
                <radialGradient id="redWaxBody" cx="34%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#EF3753" />
                  <stop offset="40%" stopColor="#B8122B" />
                  <stop offset="82%" stopColor="#7A091A" />
                  <stop offset="100%" stopColor="#4F0410" />
                </radialGradient>
                <radialGradient id="redWaxRecess" cx="62%" cy="66%" r="65%">
                  <stop offset="0%" stopColor="#C91632" />
                  <stop offset="65%" stopColor="#8E0B20" />
                  <stop offset="100%" stopColor="#5C0513" />
                </radialGradient>
              </defs>

              {/* Irregular hand-pressed wax outer blob */}
              <path
                d="M55 4C62 4 68 7 74 9C81 11 89 14 93 21C98 28 100 35 103 43C106 50 107 58 104 65C102 72 99 80 94 86C89 92 82 97 75 101C67 104 60 106 52 105C44 105 36 103 29 99C22 95 16 90 12 83C8 76 5 69 5 61C4 53 6 45 9 37C12 30 16 22 22 16C28 11 35 8 43 6C47 5 51 4 55 4Z"
                fill="url(#redWaxBody)"
                stroke="#630614"
                strokeWidth="1"
              />
              {/* Glossy wax rim specular highlight */}
              <path
                d="M25 22C34 14 46 10 59 11C69 12 78 15 84 21"
                fill="none"
                stroke="#FF99A7"
                strokeOpacity="0.45"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Recessed stamped ring */}
              <circle cx="55" cy="55" r="38" fill="url(#redWaxRecess)" stroke="#520410" strokeWidth="1.5" />
              <circle cx="55" cy="55" r="34.5" fill="none" stroke="#F8D26E" strokeOpacity="0.72" strokeWidth="1" strokeDasharray="2 2.5" />
            </svg>

            {/* Official 0129 Border Guard Emblem centered inside the red wax stamp */}
            <img
              src={UNIT_LOGO_SRC}
              alt="Хилийн цэргийн 0129 дүгээр ангийн лого"
              className="pointer-events-none absolute h-[58px] w-[58px] object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] sm:h-[66px] sm:w-[66px]"
            />
          </button>
        </div>
      </div>

      {/* Action buttons below envelope */}
      <div
        className={`relative z-20 mt-10 flex flex-col items-center gap-3 transition-all duration-500 ${
          flapOpen ? 'pointer-events-none translate-y-3 opacity-0' : 'opacity-100'
        }`}
      >
        <p className="text-xs tracking-[0.06em] text-[#FFE8BC]/88">
          Улаан лац дээр дарж дугтуйгаа нээнэ үү
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startEnvelopeSequence(true)}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#C98B17] via-[#FFE27A] to-[#C98B17] px-7 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#28070B] shadow-[0_8px_32px_rgba(245,197,66,0.42)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_10px_42px_rgba(255,218,102,0.62)] active:scale-[0.98] whitespace-nowrap"
          >
            <Volume2 className="h-4 w-4 shrink-0" />
            <span>Урилга нээх</span>
          </button>

          <button
            type="button"
            onClick={() => startEnvelopeSequence(false)}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-[#F5C542]/45 bg-[#2A060D]/70 px-4 py-2.5 text-xs tracking-[0.05em] text-[#FFE8BC] transition-colors hover:border-[#FFE484] hover:text-[#FFF8D9] whitespace-nowrap"
          >
            <VolumeX className="h-3.5 w-3.5 shrink-0" />
            <span>Хөгжимгүй нээх</span>
          </button>
        </div>
      </div>
    </div>
  );
}
