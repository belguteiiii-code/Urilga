import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CeremonialCrest, GoldenDivider, HangingOrnaments } from './Ornaments';
import { triggerFireworkBurst } from './SnowAndSparkles';

interface OpeningCurtainProps {
  guestName?: string;
  isOpening: boolean;
  onOpen: (withMusic: boolean) => void;
}

const COVER_IMAGE_DESKTOP = '/src/assets/images/midnight_gala_hall_1798012043427.jpg';
const COVER_IMAGE_MOBILE = '/src/assets/images/ceremonial_pine_frame_1798012040827.jpg';

export function OpeningCurtain({ guestName, isOpening, onOpen }: OpeningCurtainProps) {
  const [flapOpen, setFlapOpen] = useState(false);
  const [letterRising, setLetterRising] = useState(false);

  const startEnvelopeSequence = (withMusic: boolean) => {
    if (flapOpen || isOpening) return;
    setFlapOpen(true);

    // Burst golden sparks around the wax seal
    triggerFireworkBurst(window.innerWidth * 0.5, window.innerHeight * 0.46);

    window.setTimeout(() => {
      setLetterRising(true);
    }, 420);

    window.setTimeout(() => {
      onOpen(withMusic);
    }, 980);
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
      {/* Split midnight curtain panels */}
      <div
        className={`fixed inset-y-0 left-0 w-1/2 bg-[#030814] transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpening ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      <div
        className={`fixed inset-y-0 right-0 w-1/2 bg-[#030814] transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpening ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      {/* Ambient festive hall backdrop */}
      <div className="pointer-events-none fixed inset-0">
        <img
          src={COVER_IMAGE_DESKTOP}
          alt="Баярын чимэглэлтэй хүндэтгэлийн танхим"
          referrerPolicy="no-referrer"
          className="hidden h-full w-full object-cover opacity-32 md:block"
        />
        <img
          src={COVER_IMAGE_MOBILE}
          alt="Гэрэлт гацуур мод, өвлийн цас"
          referrerPolicy="no-referrer"
          className="block h-full w-full object-cover opacity-40 md:hidden"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,40,87,0.46)_0%,rgba(4,10,24,0.88)_65%,rgba(2,6,15,0.97)_100%)]" />
      </div>

      <HangingOrnaments />

      {/* Header greeting above envelope */}
      <div
        className={`relative z-20 mb-8 text-center transition-all duration-700 sm:mb-10 ${
          letterRising ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <p className="mb-2 text-[11px] tracking-[0.26em] text-[#E5C168]/90 sm:text-xs">
          ХҮНДЭТГЭЛИЙН ЦАХИМ УРИЛГА
        </p>
        {guestName ? (
          <p
            className="silver-glow-text text-xl font-medium tracking-[0.06em] text-[#FFFFFF] sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Эрхэм хүндэт <span className="text-gold-gradient font-semibold">{guestName}</span> танд
          </p>
        ) : (
          <p
            className="silver-glow-text text-lg font-medium tracking-[0.08em] text-[#F1F5FB] sm:text-xl"
            style={{ fontFamily: 'var(--font-serif-body)' }}
          >
            ХИЛИЙН ЦЭРГИЙН 0129 ДҮГЭЭР АНГИ
          </p>
        )}
      </div>

      {/* Interactive 3D Wax-Sealed Golden Envelope */}
      <div
        className={`perspective-1200 relative z-20 w-full max-w-[360px] transition-all duration-700 sm:max-w-[430px] ${
          isOpening ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="relative mx-auto aspect-[1.46/1] w-full">
          {/* Outer warm glow beneath envelope */}
          <div
            aria-hidden="true"
            className="animate-halo-breathe pointer-events-none absolute -inset-4 rounded-sm bg-[#E5C168]/18 blur-2xl"
          />

          {/* Envelope back plate */}
          <div className="absolute inset-0 rounded-sm border border-[#E5C168]/40 bg-gradient-to-b from-[#07152F] to-[#040C1E] shadow-[0_28px_80px_rgba(0,0,0,0.78)]" />

          {/* Rising engraved inner invitation card */}
          <div
            className={`envelope-letter absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-sm border border-[#E5C168]/65 bg-gradient-to-b from-[#0F2652] via-[#091836] to-[#061128] px-4 py-5 text-center shadow-[0_12px_36px_rgba(0,0,0,0.65)] ${
              letterRising ? 'is-rising' : ''
            }`}
          >
            <CeremonialCrest className="mb-2 h-11 w-11 sm:h-12 sm:w-12" />
            <p
              className="text-gold-gradient gold-glow-text text-base leading-snug font-semibold tracking-[0.04em] sm:text-lg"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ШИНЭ ЖИЛИЙН БАЯРЫН МЭНД ХҮРГЭЕ!
            </p>
            <GoldenDivider className="mx-auto my-2 max-w-[140px]" />
            <p
              className="text-[10px] font-medium tracking-[0.12em] text-[#DCE6F5] sm:text-[11px]"
              style={{ fontFamily: 'var(--font-serif-body)' }}
            >
              ХИЛИЙН ЦЭРГИЙН 0129 ДҮГЭЭР АНГИ
            </p>
          </div>

          {/* Left, right, and bottom folded triangular pockets (SVG for crisp gold hairlines) */}
          <svg
            viewBox="0 0 440 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="envLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0C214A" />
                <stop offset="100%" stopColor="#06122B" />
              </linearGradient>
              <linearGradient id="envRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0E2552" />
                <stop offset="100%" stopColor="#06122B" />
              </linearGradient>
              <linearGradient id="envBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#0A1D42" />
                <stop offset="100%" stopColor="#040B1B" />
              </linearGradient>
            </defs>
            <polygon points="0,0 220,162 0,300" fill="url(#envLeft)" stroke="#E5C168" strokeOpacity="0.24" strokeWidth="1" />
            <polygon points="440,0 220,162 440,300" fill="url(#envRight)" stroke="#E5C168" strokeOpacity="0.24" strokeWidth="1" />
            <polygon points="0,300 220,142 440,300" fill="url(#envBottom)" stroke="#E5C168" strokeOpacity="0.38" strokeWidth="1.2" />
          </svg>

          {/* Animated 3D top envelope flap */}
          <div
            className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[58%] ${
              flapOpen ? 'is-open z-0' : 'z-30'
            }`}
          >
            <svg viewBox="0 0 440 175" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" aria-hidden="true">
              <defs>
                <linearGradient id="envTopFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#13316B" />
                  <stop offset="60%" stopColor="#0B2047" />
                  <stop offset="100%" stopColor="#071532" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 440,0 220,172"
                fill="url(#envTopFlap)"
                stroke="#E5C168"
                strokeOpacity="0.52"
                strokeWidth="1.35"
              />
              {/* Inner delicate embossed border on flap */}
              <polygon
                points="18,8 422,8 220,158"
                fill="none"
                stroke="#FBE8A6"
                strokeOpacity="0.22"
                strokeWidth="0.9"
              />
            </svg>
          </div>

          {/* Clickable sculpted Golden Wax Seal button */}
          <button
            type="button"
            onClick={() => startEnvelopeSequence(true)}
            aria-label="Алтан лацтай дугтуйг нээж урилга үзэх"
            className={`absolute top-[55%] left-1/2 z-40 flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#FFF1BC]/80 bg-[radial-gradient(circle_at_35%_30%,#FFF4C4_0%,#E7C266_36%,#B5872B_78%,#7A5412_100%)] text-[#2A1903] transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBE8A6] sm:h-[88px] sm:w-[88px] ${
              flapOpen
                ? 'pointer-events-none scale-125 opacity-0 -translate-x-1/2 -translate-y-1/2'
                : 'animate-seal-pulse hover:scale-110'
            }`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="mb-0.5 h-5 w-5 opacity-90" aria-hidden="true">
              <path d="M12 2L14.6 8.6L21.6 9.1L16.3 13.7L17.9 20.6L12 16.9L6.1 20.6L7.7 13.7L2.4 9.1L9.4 8.6L12 2Z" />
            </svg>
            <span
              className="text-[11px] font-bold tracking-[0.14em] tabular-nums"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              0129
            </span>
          </button>
        </div>
      </div>

      {/* Action buttons below envelope */}
      <div
        className={`relative z-20 mt-9 flex flex-col items-center gap-3 transition-all duration-500 ${
          flapOpen ? 'pointer-events-none translate-y-3 opacity-0' : 'opacity-100'
        }`}
      >
        <p className="text-xs tracking-[0.06em] text-[#DCE6F5]/80">
          Алтан лац дээр дарж дугтуйгаа нээнэ үү
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => startEnvelopeSequence(true)}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#C89B3C] via-[#F2D583] to-[#C89B3C] px-6 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#050D1E] shadow-[0_8px_30px_rgba(229,193,104,0.34)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_10px_38px_rgba(229,193,104,0.52)] active:scale-[0.98] whitespace-nowrap"
          >
            <Volume2 className="h-4 w-4 shrink-0" />
            <span>Урилга нээх</span>
          </button>

          <button
            type="button"
            onClick={() => startEnvelopeSequence(false)}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-[#E5C168]/35 bg-[#040C1E]/60 px-4 py-2.5 text-xs tracking-[0.05em] text-[#DCE6F5]/85 transition-colors hover:border-[#FBE8A6]/60 hover:text-[#FBE8A6] whitespace-nowrap"
          >
            <VolumeX className="h-3.5 w-3.5 shrink-0" />
            <span>Хөгжимгүй нээх</span>
          </button>
        </div>
      </div>
    </div>
  );
}
