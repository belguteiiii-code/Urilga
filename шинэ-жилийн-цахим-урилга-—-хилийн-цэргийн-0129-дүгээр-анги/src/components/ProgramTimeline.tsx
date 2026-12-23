import { Award, Music4, Sparkles, Star, Users, Wine } from 'lucide-react';
import { FrameCorners, GoldenDivider } from './Ornaments';

interface ProgramItem {
  time: string;
  title: string;
  desc: string;
  icon: typeof Star;
}

const PROGRAM_ITEMS: ProgramItem[] = [
  {
    time: '17:30',
    title: 'Зочид угтан авах',
    desc: 'Хүндэтгэлийн зураг авахуулах, баярын мэнд солилцох',
    icon: Users,
  },
  {
    time: '18:00',
    title: 'Баярын нээлтийн ёслол',
    desc: 'Ангийн захирагчийн шинэ жилийн мэндчилгээ',
    icon: Star,
  },
  {
    time: '18:30',
    title: 'Шагнал гардуулах ёслол',
    desc: 'Оны шилдэг офицер, ахлагч, албан хаагчдыг алдаршуулах',
    icon: Award,
  },
  {
    time: '19:30',
    title: 'Баярын цэнгүүн, урлагийн тоглолт',
    desc: 'Хүндэтгэлийн зоог, урлагийн номерууд',
    icon: Wine,
  },
  {
    time: '21:00',
    title: 'Азын сугалаа, бэлэг гардуулах',
    desc: 'Гэнэтийн бэлэг, баярын хөгжөөнт тэмцээн',
    icon: Sparkles,
  },
  {
    time: '22:00',
    title: 'Үдшийн бүжиг, ерөөлийн мөч',
    desc: 'Шинэ оны хамтын зураг, баярын хаалт',
    icon: Music4,
  },
];

export function ProgramTimeline() {
  return (
    <div className="invitation-card-surface invitation-foil-frame relative overflow-hidden rounded-sm px-6 py-12 sm:px-14 sm:py-16">
      <FrameCorners />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#E5C168]/10 blur-3xl"
      />

      <div className="relative mb-11 text-center">
        <p className="mb-2 text-xs font-medium tracking-[0.24em] text-[#E5C168]/90">
          ҮДЭШЛЭГИЙН ДАРААЛАЛ
        </p>
        <h3
          className="text-gold-gradient gold-glow-text text-3xl font-semibold tracking-[0.04em] sm:text-4xl md:text-[40px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Баярын хөтөлбөр
        </h3>
        <GoldenDivider className="mx-auto mt-5 max-w-[220px]" />
      </div>

      {/* Symmetrical golden timeline rail */}
      <div className="relative mx-auto max-w-xl">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[58px] w-px bg-gradient-to-b from-transparent via-[#E5C168]/50 to-transparent sm:left-[78px]"
        />

        <ol className="space-y-7">
          {PROGRAM_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.time} className="group relative flex items-start gap-4 sm:gap-6">
                <span
                  className="w-11 shrink-0 pt-1 text-right text-base font-semibold tabular-nums text-[#FBE8A6] sm:w-14 sm:text-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.time}
                </span>

                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5C168]/65 bg-gradient-to-b from-[#132C5C] to-[#081736] text-[#FBE8A6] shadow-[0_0_20px_rgba(229,193,104,0.25)] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </div>

                <div className="min-w-0 flex-1 pb-1">
                  <h4
                    className="text-base font-medium text-[#F7FAFE] sm:text-lg"
                    style={{ fontFamily: 'var(--font-serif-body)' }}
                  >
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#DCE6F5]/75 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
