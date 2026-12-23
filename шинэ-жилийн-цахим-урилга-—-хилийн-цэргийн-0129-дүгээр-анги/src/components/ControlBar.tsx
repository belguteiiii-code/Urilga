import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface ControlBarProps {
  isAutoScrolling: boolean;
  isMusicPlaying: boolean;
  onToggleScroll: () => void;
  onReplay: () => void;
  onToggleMusic: () => void;
}

export function ControlBar({
  isAutoScrolling,
  isMusicPlaying,
  onToggleScroll,
  onReplay,
  onToggleMusic,
}: ControlBarProps) {
  const btnBase =
    'inline-flex min-h-[40px] sm:min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-sm px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-medium tracking-[0.03em] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBE8A6]';

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none"
      role="region"
      aria-label="Урилгын удирдлага"
    >
      <div className="pointer-events-auto flex max-w-full items-center gap-1 sm:gap-2 rounded-sm border border-[#E5C168]/35 bg-[#040C1E]/88 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md">
        <button
          type="button"
          onClick={onToggleScroll}
          className={`${btnBase} ${
            isAutoScrolling
              ? 'bg-[#E5C168]/16 text-[#FBE8A6] hover:bg-[#E5C168]/26'
              : 'bg-gradient-to-r from-[#C89B3C] to-[#ECCD77] text-[#050D1E] hover:brightness-105'
          }`}
        >
          {isAutoScrolling ? (
            <>
              <Pause className="h-3.5 w-3.5 shrink-0" />
              <span>Түр зогсоох</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 shrink-0" />
              <span>Үргэлжлүүлэх</span>
            </>
          )}
        </button>

        <div className="h-5 w-px bg-[#E5C168]/22" aria-hidden="true" />

        <button
          type="button"
          onClick={onReplay}
          className={`${btnBase} text-[#DCE6F5] hover:bg-[#13316B]/55 hover:text-[#FFF4CC]`}
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          <span>Дахин үзэх</span>
        </button>

        <div className="h-5 w-px bg-[#E5C168]/22" aria-hidden="true" />

        <button
          type="button"
          onClick={onToggleMusic}
          className={`${btnBase} ${
            isMusicPlaying
              ? 'text-[#FBE8A6] hover:bg-[#E5C168]/18'
              : 'text-[#DCE6F5]/85 hover:bg-[#13316B]/55 hover:text-[#FFF4CC]'
          }`}
        >
          {isMusicPlaying ? (
            <>
              <Volume2 className="h-3.5 w-3.5 shrink-0" />
              <span>Хөгжим унтраах</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 shrink-0" />
              <span>Хөгжим асаах</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
