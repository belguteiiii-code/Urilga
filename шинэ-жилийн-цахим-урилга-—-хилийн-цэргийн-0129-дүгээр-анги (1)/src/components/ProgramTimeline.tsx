import { Award, Music4, PartyPopper, Sparkles, Star, Users, Wine } from 'lucide-react';
import { CrimsonGoldDivider, PorcelainCorners } from './Ornaments';

interface ProgramItem {
  time: string;
  title: string;
  desc: string;
  icon: typeof Star;
}

const PROGRAM_ITEMS: ProgramItem[] = [
  {
    time: '18:00',
    title: 'Зочид угтан авах',
    desc: 'Хүндэтгэлийн зураг авахуулах, баярын мэнд солилцох',
    icon: Users,
  },
  {
    time: '18:30',
    title: 'Баярын нээлтийн ёслол',
    desc: 'Ангийн захирагчийн шинэ жилийн мэндчилгээ',
    icon: Star,
  },
  {
    time: '19:00',
    title: 'Шагнал гардуулах ёслол',
    desc: 'Оны шилдэг офицер, ахлагч, ажилтан, алба хаагчдыг алдаршуулах',
    icon: Award,
  },
  {
    time: '20:00',
    title: 'Баярын цэнгүүн, урлагийн тоглолт',
    desc: 'Хүндэтгэлийн зоог, урлагийн номерууд',
    icon: Wine,
  },
  {
    time: '21:15',
    title: 'Азын сугалаа, хөгжөөнт тэмцээн',
    desc: 'Гэнэтийн бэлэг, баярын бэлэг гардуулах',
    icon: Sparkles,
  },
  {
    time: '22:15',
    title: 'Үдшийн бүжиг, ерөөлийн мөч',
    desc: 'Шинэ оны хамтын зураг, хөгжим бүжиг',
    icon: Music4,
  },
  {
    time: '23:00',
    title: 'Баярын хаалт',
    desc: 'Үдэшлэгийн өндөрлөгөө, сайн сайхны ерөөл',
    icon: PartyPopper,
  },
];

export function ProgramTimeline() {
  return (
    <div className="porcelain-card-surface porcelain-sharp-frame relative overflow-hidden rounded-sm px-6 py-12 sm:px-14 sm:py-16">
      <PorcelainCorners />

      <div className="relative mb-11 text-center">
        <p className="mb-2 text-xs font-bold tracking-[0.24em] text-[#B81631]">
          ҮДЭШЛЭГИЙН ДАРААЛАЛ
        </p>
        <h3
          className="text-crimson-sharp text-3xl font-bold tracking-[0.03em] sm:text-4xl md:text-[42px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Баярын хөтөлбөр
        </h3>
        <CrimsonGoldDivider className="mx-auto mt-5 max-w-[220px]" />
      </div>

      {/* Symmetrical sharp crimson-gold timeline rail */}
      <div className="relative mx-auto max-w-xl">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[61px] w-[1.5px] bg-gradient-to-b from-transparent via-[#C9931A]/70 to-transparent sm:left-[77px]"
        />

        <ol className="space-y-7">
          {PROGRAM_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.time} className="group relative flex items-start gap-4 sm:gap-6">
                <span
                  className="text-crimson-sharp w-11 shrink-0 pt-1 text-right text-base font-bold sm:w-14 sm:text-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.time}
                </span>

                <div className="ruby-gold-medallion relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#FFF0A8] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>

                <div className="min-w-0 flex-1 pb-1">
                  <h4
                    className="text-base font-semibold text-[#6E0B1B] sm:text-lg"
                    style={{ fontFamily: 'var(--font-serif-body)' }}
                  >
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C3A3F] sm:text-sm">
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
