import { ArrowUpRight } from 'lucide-react';
import { FaAward, FaBolt, FaCode, FaTrophy } from 'react-icons/fa6';
import { AchievementItem } from '../types/portfolio';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  return (
    <div className="lg:col-span-5 lg:pt-16">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-white via-zinc-50/70 to-zinc-100/60 dark:from-[#16161D] dark:via-[#111117] dark:to-[#0C0C10] border border-zinc-200/90 dark:border-white/[0.1] shadow-[0_14px_38px_-18px_rgba(15,23,42,0.18)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_52px_-22px_rgba(0,0,0,0.75)] p-6 md:p-8 space-y-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-400 via-orange-500 to-blue-500/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-500/[0.08] dark:bg-amber-400/[0.09] blur-2xl"
        />

        <div className="relative z-10 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-amber-600 dark:text-amber-400 font-semibold uppercase tracking-[0.08em]">
              Recognition
            </p>
            <h3 className="font-display italic text-2xl md:text-3xl font-medium text-[#09090B] dark:text-[#F4F4F5] mt-1">
              Achievements &amp; Certifications
            </h3>
          </div>
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] shrink-0">
            <FaTrophy className="w-5 h-5" />
          </div>
        </div>

        <div className="relative z-10 space-y-2 sm:space-y-3.5">
          {achievements
            .filter(
              (ach) =>
                !/genai powered data analytics simulation|bug arena/i.test(ach.title)
            )
            .map((ach, index) => {
              const linkUrl =
                ach.url ||
                (/smart india hackathon/i.test(ach.title)
                  ? 'https://lnkd.in/p/gquuHGb4'
                  : /google cloud skill badges/i.test(ach.title)
                    ? 'https://lnkd.in/p/gGXc_CCg'
                    : /generative ai mastermind/i.test(ach.title)
                      ? 'https://lnkd.in/p/gSCxkxKv'
                      : undefined);

              const achThemes = [
                {
                  Icon: FaTrophy,
                  badge: 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
                  accent: 'from-amber-400 via-orange-500/75 to-transparent',
                  org: 'text-amber-700 dark:text-amber-400',
                },
                {
                  Icon: FaAward,
                  badge: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30',
                  accent: 'from-blue-400 via-cyan-500/75 to-transparent',
                  org: 'text-blue-600 dark:text-blue-400',
                },
                {
                  Icon: FaBolt,
                  badge: 'bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30',
                  accent: 'from-violet-400 via-fuchsia-500/75 to-transparent',
                  org: 'text-violet-600 dark:text-violet-400',
                },
                {
                  Icon: FaCode,
                  badge: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
                  accent: 'from-emerald-400 via-teal-500/75 to-transparent',
                  org: 'text-emerald-600 dark:text-emerald-400',
                },
              ];
              const th = achThemes[index % achThemes.length];
              const AchIcon = th.Icon;

              const innerContent = (
                <div className="relative z-10 flex items-center sm:items-start gap-2.5 sm:gap-3.5">
                  <span className={`inline-flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border shrink-0 sm:mt-0.5 transition-transform duration-200 group-hover:scale-105 ${th.badge}`}>
                    <AchIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <div className={`min-w-0 flex-1 space-y-0 sm:space-y-1 ${linkUrl ? 'pr-8 sm:pr-10' : ''}`}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-[12.5px] sm:text-[14.5px] leading-tight sm:leading-snug font-semibold tracking-[-0.01em] text-[#09090B] dark:text-[#F4F4F5] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                        {ach.title}
                      </h4>
                      <span className="hidden sm:inline font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                        {String(index + 1).padStart(2, '0')} · {ach.date}
                      </span>
                    </div>
                    <div className={`text-[10.5px] sm:text-xs leading-tight font-semibold ${th.org}`}>
                      {ach.organization}
                    </div>
                    <p className="hidden sm:block text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {ach.detail}
                    </p>
                  </div>
                </div>
              );

              const cardShell =
                'relative overflow-hidden block group rounded-2xl bg-gradient-to-br from-zinc-50 via-white to-zinc-100/70 dark:from-white/[0.045] dark:via-white/[0.025] dark:to-white/[0.015] border border-zinc-200/80 dark:border-white/[0.08] hover:border-amber-500/45 dark:hover:border-white/[0.22] shadow-[0_4px_16px_-10px_rgba(15,23,42,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:shadow-[0_14px_28px_-14px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-y-0.5 px-3 py-2 sm:p-4';

              return linkUrl ? (
                <a
                  key={ach.id}
                  href={linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View credential for ${ach.title}`}
                  className={`${cardShell} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b ${th.accent} opacity-60 group-hover:opacity-100 transition-opacity`}
                  />
                  {innerContent}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 z-20 inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-zinc-900/85 dark:bg-black/60 backdrop-blur-md border border-white/15 text-white shadow-sm transition-all duration-200 group-hover:bg-[#2563EB] group-hover:border-[#60A5FA]/40 group-hover:-translate-y-0.5 group-hover:scale-105"
                  >
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ) : (
                <div key={ach.id} className={cardShell}>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b ${th.accent} opacity-60 group-hover:opacity-100 transition-opacity`}
                  />
                  <AchIcon
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -bottom-3 w-16 h-16 text-zinc-900/[0.035] dark:text-white/[0.04] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  />
                  {innerContent}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
