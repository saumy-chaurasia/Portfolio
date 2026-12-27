import { ArrowUpRight } from 'lucide-react';
import {
  FaBullhorn,
  FaChalkboardUser,
  FaFilm,
  FaInstagram,
  FaMasksTheater,
  FaMicrophone,
  FaPalette,
  FaRocket,
  FaVideo,
  FaYoutube,
} from 'react-icons/fa6';
import { ExperienceItem, InterestItem } from '../types/portfolio';
import { SAUMY_SOCIAL_REDIRECTS } from '../data/portfolioFacts';

interface LeadershipSectionProps {
  experience: ExperienceItem[];
  interests: InterestItem[];
}

export function LeadershipSection({ experience, interests }: LeadershipSectionProps) {
  return (
    <div className="lg:col-span-7 space-y-12">
      <div>
        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2">
          Campus &amp; Community
        </p>
        <h2 className="font-display italic text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5] mb-9">
          Leadership &amp; Roles
        </h2>

        <div className="space-y-4">
          {experience.map((item, idx) => {
            const roleStyles = [
              {
                Icon: FaVideo,
                chip: 'bg-gradient-to-br from-rose-500/20 to-pink-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
                accent: 'from-rose-500 via-pink-500/80 to-transparent',
                topLine: 'via-rose-500/50',
                glow: 'from-rose-500/[0.07] dark:from-rose-500/[0.11]',
                org: 'text-rose-600 dark:text-rose-400',
              },
              {
                Icon: FaBullhorn,
                chip: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
                accent: 'from-blue-500 via-cyan-500/80 to-transparent',
                topLine: 'via-blue-500/50',
                glow: 'from-blue-500/[0.07] dark:from-blue-500/[0.11]',
                org: 'text-blue-600 dark:text-blue-400',
              },
              {
                Icon: FaMasksTheater,
                chip: 'bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
                accent: 'from-violet-500 via-fuchsia-500/80 to-transparent',
                topLine: 'via-violet-500/50',
                glow: 'from-violet-500/[0.07] dark:from-violet-500/[0.11]',
                org: 'text-violet-600 dark:text-violet-400',
              },
              {
                Icon: FaRocket,
                chip: 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
                accent: 'from-amber-500 via-orange-500/80 to-transparent',
                topLine: 'via-amber-500/50',
                glow: 'from-amber-500/[0.07] dark:from-amber-500/[0.11]',
                org: 'text-amber-600 dark:text-amber-400',
              },
            ];
            const st = roleStyles[idx % roleStyles.length];
            const RoleIcon = st.Icon;

            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-zinc-50/70 to-zinc-100/60 dark:from-[#16161C] dark:via-[#121217] dark:to-[#0C0C10] border border-zinc-200/90 dark:border-white/[0.09] hover:border-zinc-300 dark:hover:border-white/[0.22] shadow-[0_6px_22px_-12px_rgba(15,23,42,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_30px_-18px_rgba(0,0,0,0.7)] hover:shadow-[0_18px_36px_-16px_rgba(15,23,42,0.2)] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_20px_42px_-18px_rgba(0,0,0,0.8)] transition-all duration-200 hover:-translate-y-0.5 p-3 sm:p-6 flex items-start gap-3 sm:gap-4"
              >
                {/* Top specular accent line */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent ${st.topLine} to-transparent opacity-60 group-hover:opacity-100 transition-opacity`}
                />
                {/* Left accent bar on hover */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b ${st.accent} opacity-50 group-hover:opacity-100 transition-opacity`}
                />
                {/* Subtle corner ambient sheen */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 -left-12 w-36 h-36 rounded-full bg-gradient-to-br ${st.glow} to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
                {/* Faint watermark emblem */}
                <RoleIcon
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -bottom-4 w-20 h-20 sm:w-24 sm:h-24 text-zinc-900/[0.035] dark:text-white/[0.04] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                />

                <div
                  className={`relative z-10 inline-flex items-center justify-center w-9 h-9 rounded-xl sm:w-12 sm:h-12 sm:rounded-2xl border shrink-0 transition-transform duration-200 group-hover:scale-105 ${st.chip}`}
                >
                  <RoleIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="relative z-10 min-w-0 flex-1 space-y-0.5 sm:space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0 sm:gap-2">
                    <h3 className="text-[14.5px] sm:text-[16px] leading-snug font-semibold tracking-[-0.01em] text-[#09090B] dark:text-[#F4F4F5]">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.06em] tabular-nums text-zinc-500 dark:text-zinc-400">
                      {String(idx + 1).padStart(2, '0')} · {item.period}
                    </span>
                  </div>
                  <div className={`text-[11px] sm:text-xs leading-tight font-semibold ${st.org}`}>
                    {item.company}
                  </div>
                  <p className="sm:hidden text-[11.5px] leading-snug text-zinc-600 dark:text-zinc-400">
                    {item.id === 'pos-1'
                      ? 'Led social media and video coverage for college hackathons.'
                      : item.id === 'pos-2'
                        ? 'Anchored and managed the Bug Arena debugging event.'
                        : item.id === 'pos-3'
                          ? 'Directed stage productions and campus drama teams.'
                          : item.id === 'pos-4'
                            ? 'Promoted eDC IIT Delhi programs on campus.'
                            : item.summary.length > 60
                              ? `${item.summary.slice(0, 57).trimEnd()}…`
                              : item.summary}
                  </p>
                  <p className="hidden sm:block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 pt-0.5">
                    {item.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-display italic text-2xl md:text-3xl font-medium text-[#09090B] dark:text-[#F4F4F5]">
          Beyond Code
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
          {interests.map((interest) => {
            const isVideo = /video|edit/i.test(interest.title);
            const isSpeaker = /speaker|public/i.test(interest.title);
            const isArtist = /artist|art/i.test(interest.title);
            const hasSingleArrow = isVideo || isSpeaker;

            const InterestIcon = isVideo
              ? FaFilm
              : isSpeaker
                ? FaMicrophone
                : isArtist
                  ? FaPalette
                  : FaChalkboardUser;

            const cardBg = isVideo
              ? 'bg-gradient-to-br from-[#7C3AED] to-[#C026D3] border-white/15'
              : isSpeaker
                ? 'bg-gradient-to-br from-[#EA580C] to-[#DB2777] border-white/15'
                : isArtist
                  ? 'bg-gradient-to-br from-[#059669] via-[#0F766E] to-[#115E59] border-white/15'
                  : 'bg-gradient-to-br from-[#0284C7] to-[#1D4ED8] border-white/15';

            return (
              <div
                key={interest.title}
                className={`group relative overflow-hidden rounded-2xl border shadow-[0_10px_28px_-12px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_38px_-14px_rgba(0,0,0,0.48)] transition-all duration-200 hover:-translate-y-1 p-3.5 sm:p-6 flex flex-col justify-between gap-2.5 sm:gap-5 min-h-0 sm:min-h-[200px] ${cardBg}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/35"
                />
                <InterestIcon
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -bottom-4 w-20 h-20 sm:w-28 sm:h-28 text-white/[0.11] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                />

                {isArtist ? (
                  <div className="relative z-20 flex items-center sm:items-start justify-between gap-2.5 sm:gap-3">
                    <div className="relative overflow-hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-[13px] border border-white/70 bg-gradient-to-br from-white/[0.34] via-white/[0.12] to-white/[0.20] backdrop-blur-xl backdrop-saturate-[160%] shadow-[0_12px_24px_-10px_rgba(0,0,0,0.42),inset_0_1.5px_1.5px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(255,255,255,0.28)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.07] group-hover:-rotate-[2.5deg] shrink-0">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[2px] rounded-[10px] border border-white/45"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[12px] bg-gradient-to-br from-white/40 via-white/[0.06] to-transparent"
                      />
                      <InterestIcon className="relative z-10 w-4.5 h-4.5 sm:w-5 sm:h-5 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
                    </div>

                    <div className="flex flex-row sm:flex-col gap-1.5 shrink-0 sm:w-[134px]">
                      <a
                        href={SAUMY_SOCIAL_REDIRECTS.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Visit Saumy Chaurasia's art on Instagram"
                        className="group/sub relative overflow-hidden flex items-center justify-between gap-1.5 sm:gap-2 rounded-xl border border-white/70 bg-gradient-to-br from-white/[0.30] via-white/[0.10] to-white/[0.18] hover:from-white/[0.40] hover:to-white/[0.24] backdrop-blur-xl backdrop-saturate-[160%] shadow-[0_10px_20px_-8px_rgba(0,0,0,0.38),inset_0_1.5px_1.5px_rgba(255,255,255,0.82),inset_0_-2px_3px_rgba(255,255,255,0.24)] px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-[1.5px] rounded-[10px] border border-white/40"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[11px] bg-gradient-to-br from-white/35 via-white/[0.05] to-transparent"
                        />
                        <span className="relative z-10 flex items-center gap-1.5 sm:gap-2 min-w-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
                          <FaInstagram className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-white" />
                          <span className="text-[11px] sm:text-xs font-semibold truncate">Instagram</span>
                        </span>
                        <ArrowUpRight className="relative z-10 w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:-translate-y-0.5" />
                      </a>
                      <a
                        href={SAUMY_SOCIAL_REDIRECTS.youtube}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Visit Saumy Chaurasia's art channel on YouTube"
                        className="group/sub relative overflow-hidden flex items-center justify-between gap-1.5 sm:gap-2 rounded-xl border border-white/70 bg-gradient-to-br from-white/[0.30] via-white/[0.10] to-white/[0.18] hover:from-white/[0.40] hover:to-white/[0.24] backdrop-blur-xl backdrop-saturate-[160%] shadow-[0_10px_20px_-8px_rgba(0,0,0,0.38),inset_0_1.5px_1.5px_rgba(255,255,255,0.82),inset_0_-2px_3px_rgba(255,255,255,0.24)] px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-[1.5px] rounded-[10px] border border-white/40"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[11px] bg-gradient-to-br from-white/35 via-white/[0.05] to-transparent"
                        />
                        <span className="relative z-10 flex items-center gap-1.5 sm:gap-2 min-w-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
                          <FaYoutube className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-white" />
                          <span className="text-[11px] sm:text-xs font-semibold truncate">YouTube</span>
                        </span>
                        <ArrowUpRight className="relative z-10 w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 overflow-hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-[13px] border border-white/70 bg-gradient-to-br from-white/[0.34] via-white/[0.12] to-white/[0.20] backdrop-blur-xl backdrop-saturate-[160%] shadow-[0_12px_24px_-10px_rgba(0,0,0,0.42),inset_0_1.5px_1.5px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(255,255,255,0.28)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.07] group-hover:-rotate-[2.5deg]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[2px] rounded-[10px] border border-white/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[12px] bg-gradient-to-br from-white/40 via-white/[0.06] to-transparent"
                    />
                    <InterestIcon className="relative z-10 w-4.5 h-4.5 sm:w-5 sm:h-5 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
                  </div>
                )}

                <div className={`relative z-10 space-y-0.5 sm:space-y-1.5 ${hasSingleArrow ? 'pr-10 sm:pr-11' : ''}`}>
                  <div className="font-display text-lg sm:text-2xl leading-tight font-medium text-white">
                    {interest.title}
                  </div>
                  <p className="sm:hidden text-[11.5px] leading-snug text-white/85">
                    {isVideo
                      ? 'Pro-level reels for GFG SRMCEM and tech educators.'
                      : isSpeaker
                        ? 'Stage presence from dramatics and tech events.'
                        : isArtist
                          ? 'Original sketches, paintings, and art content.'
                          : /teaching|tutor/i.test(interest.title)
                            ? 'Part-time tutoring for school students.'
                            : interest.detail.length > 55
                              ? `${interest.detail.slice(0, 52).trimEnd()}…`
                              : interest.detail}
                  </p>
                  <p className="hidden sm:block text-sm leading-relaxed text-white/85">
                    {interest.detail}
                  </p>
                </div>

                {isVideo && (
                  <a
                    href={SAUMY_SOCIAL_REDIRECTS.highlights}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Watch video editing highlights on Instagram"
                    title="View video editing highlights"
                    className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-black/35 hover:bg-black/55 backdrop-blur-md border border-white/25 text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                {isSpeaker && (
                  <a
                    href={SAUMY_SOCIAL_REDIRECTS.publicSpeaking}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View public speaking highlight on LinkedIn"
                    title="View public speaking highlight"
                    className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-black/35 hover:bg-black/55 backdrop-blur-md border border-white/25 text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
