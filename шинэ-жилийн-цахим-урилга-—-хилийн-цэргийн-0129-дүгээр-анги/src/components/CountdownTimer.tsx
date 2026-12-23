import { useEffect, useState } from 'react';

interface CountdownTimerProps {
  targetDateIso?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

const DEFAULT_TARGET = '2026-12-26T18:00:00';

function computeTimeLeft(targetIso: string): TimeLeft {
  const parsed = new Date(targetIso).getTime();
  const safeTarget = Number.isFinite(parsed) ? parsed : new Date(DEFAULT_TARGET).getTime();
  const diff = safeTarget - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    reached: false,
  };
}

function pad2(num: number): string {
  return String(num).padStart(2, '0');
}

export function CountdownTimer({ targetDateIso }: CountdownTimerProps) {
  const effectiveTarget = targetDateIso?.trim() ? targetDateIso : DEFAULT_TARGET;
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft(effectiveTarget));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(effectiveTarget));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(effectiveTarget));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [effectiveTarget]);

  if (timeLeft.reached) {
    return (
      <div className="mx-auto mt-10 max-w-md border-y border-[#E5C168]/35 py-4 text-center">
        <p
          className="text-gold-gradient gold-glow-text text-xl font-semibold tracking-[0.06em]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          БАЯРЫН ЁСЛОЛ ЭХЭЛЛЭЭ!
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Өдөр', value: pad2(timeLeft.days) },
    { label: 'Цаг', value: pad2(timeLeft.hours) },
    { label: 'Минут', value: pad2(timeLeft.minutes) },
    { label: 'Секунд', value: pad2(timeLeft.seconds) },
  ];

  return (
    <div className="mx-auto mt-10 w-full max-w-lg" aria-label="Баярын ёслол болох хугацаа">
      <div className="mb-4 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E5C168]/65" aria-hidden="true" />
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#F5D98B] sm:text-xs">
          Баярын ёслол болох хугацаа
        </p>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E5C168]/65" aria-hidden="true" />
      </div>

      <div className="invitation-foil-frame relative overflow-hidden rounded-sm">
        <div className="grid grid-cols-4 divide-x divide-[#E5C168]/18 bg-[#051026]/78 py-4 backdrop-blur-md sm:py-5">
          {units.map((u) => (
            <div key={u.label} className="flex flex-col items-center justify-center px-2">
              <span
                className="text-gold-gradient gold-glow-text text-3xl leading-none font-semibold tabular-nums sm:text-[42px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {u.value}
              </span>
              <span className="mt-2 text-[11px] tracking-[0.12em] text-[#DCE6F5]/82 sm:text-xs">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
