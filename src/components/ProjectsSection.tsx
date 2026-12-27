import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PortfolioProject } from '../types/portfolio';
import { SafeImage } from './SafeImage';
import { SpecimenVisual } from './SpecimenVisual';
import { ScrollScrubVideo } from './ScrollScrubVideo';

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  githubLink: string;
  onSelectProject: (id: string) => void;
}

export function ProjectsSection({ projects, githubLink, onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="scroll-mt-16 py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="mb-12 space-y-2">
          <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            Selected Builds
          </p>
          <h2 className="font-display italic text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5]">
            Featured Projects
          </h2>
        </div>

        <div className="space-y-6">
          {projects.map((project, index) => {
            const isFeatured = index === 0 || project.id === 'k4kissan';
            const isAI = /ai|ml/i.test(project.category);
            const hasVideo = Boolean(
              project.videoUrl ||
                project.id === 'k4kissan' ||
                project.id === 'medilens-ai' ||
                project.id === 'dukan-dost'
            );
            const videoSrc =
              project.id === 'k4kissan'
                ? '/assets/aistudio/k4kissan_demo_web.mp4?v=3'
                : project.id === 'medilens-ai'
                  ? '/assets/aistudio/medilens_demo_web.mp4?v=2'
                  : project.id === 'dukan-dost'
                    ? '/assets/aistudio/dukandost_demo_web.mp4?v=2'
                    : project.videoUrl || '';
            const posterSrc =
              project.id === 'k4kissan'
                ? '/assets/aistudio/k4kissan_poster.jpg'
                : project.id === 'medilens-ai'
                  ? '/assets/aistudio/medilens_poster.jpg'
                  : project.id === 'dukan-dost'
                    ? '/assets/aistudio/dukandost_poster.jpg'
                    : project.imageUrl;

            const accentTheme = isFeatured
              ? {
                  topLine: 'from-emerald-500 via-teal-400 to-transparent',
                  cardHover:
                    'hover:shadow-[0_24px_48px_-20px_rgba(16,185,129,0.22)] hover:border-emerald-500/40 dark:hover:border-emerald-400/35',
                  badge:
                    'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
                  badgeLabel: 'Featured',
                  dot: 'bg-emerald-500',
                  button:
                    'bg-gradient-to-r from-[#09090B] to-[#27272A] dark:from-emerald-500 dark:to-teal-500 dark:text-[#042419]',
                  ring: 'focus-visible:ring-emerald-500',
                  surface: 'dark:from-[#15171A] dark:to-[#0E1012]',
                }
              : isAI
                ? {
                    topLine: 'from-blue-500 via-cyan-400 to-transparent',
                    cardHover:
                      'hover:shadow-[0_24px_48px_-20px_rgba(59,130,246,0.26)] hover:border-blue-500/40 dark:hover:border-cyan-400/35',
                    badge:
                      'bg-blue-500/10 text-blue-700 dark:text-cyan-300 border-blue-500/20',
                    badgeLabel: project.category,
                    dot: 'bg-blue-500 dark:bg-cyan-400',
                    button:
                      'bg-gradient-to-r from-[#09090B] to-[#27272A] dark:from-blue-500 dark:to-cyan-400 dark:text-[#061A2B]',
                    ring: 'focus-visible:ring-cyan-400',
                    surface: 'dark:from-[#151519] dark:to-[#0E0E11]',
                  }
                : {
                    topLine: 'from-amber-500 via-orange-400 to-transparent',
                    cardHover:
                      'hover:shadow-[0_24px_48px_-20px_rgba(245,158,11,0.24)] hover:border-amber-500/40 dark:hover:border-amber-400/35',
                    badge:
                      'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
                    badgeLabel: project.category,
                    dot: 'bg-amber-500',
                    button:
                      'bg-gradient-to-r from-[#09090B] to-[#27272A] dark:from-amber-500 dark:to-orange-400 dark:text-[#231403]',
                    ring: 'focus-visible:ring-amber-500',
                    surface: 'dark:from-[#151519] dark:to-[#0E0E11]',
                  };

            const videoAspectClass =
              project.id === 'k4kissan'
                ? 'aspect-[1280/648]'
                : project.id === 'medilens-ai'
                  ? 'aspect-[1080/544]'
                  : project.id === 'dukan-dost'
                    ? 'aspect-[1080/546]'
                    : 'aspect-video';

            return (
              <article
                key={project.id}
                className={`group relative overflow-hidden rounded-3xl bg-white dark:bg-gradient-to-br ${accentTheme.surface} border border-zinc-200/90 dark:border-white/[0.09] shadow-[0_8px_30px_-14px_rgba(15,23,42,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_40px_-20px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-0.5 p-3.5 md:p-5 ${accentTheme.cardHover}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accentTheme.topLine} opacity-80`}
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  {hasVideo ? (
                    <div
                      className={`lg:col-span-7 relative w-full ${videoAspectClass} rounded-2xl overflow-hidden bg-black ring-1 ring-black/5 dark:ring-white/10`}
                    >
                      <ScrollScrubVideo
                        src={videoSrc}
                        poster={posterSrc}
                        ariaLabel={`${project.title} walkthrough video`}
                        startVisibility={0.7}
                        finishAtFraction={
                          project.id === 'medilens-ai' || project.id === 'dukan-dost'
                            ? 4 / 6
                            : undefined
                        }
                        clickPlaybackRate={
                          project.id === 'medilens-ai' || project.id === 'dukan-dost'
                            ? 1.5
                            : 1
                        }
                        accentColor={isAI ? 'blue' : isFeatured ? 'emerald' : 'amber'}
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className={`lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${accentTheme.ring} ring-1 ring-black/5 dark:ring-white/10`}
                    >
                      {project.visualType === 'specimen' ? (
                        <SpecimenVisual title={project.title} compact />
                      ) : (
                        <SafeImage
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-black/45 backdrop-blur-md border border-white/20 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </button>
                  )}

                  <div className="lg:col-span-5 flex flex-col justify-between p-2 sm:p-3 lg:py-4 lg:pr-3 space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-md border font-semibold ${accentTheme.badge}`}
                        >
                          {accentTheme.badgeLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-display italic text-3xl md:text-4xl font-medium tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5]">
                        {project.title}
                      </h3>

                      <p className="text-sm md:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.summary}
                      </p>

                      <div className="pt-3 space-y-2.5 border-t border-zinc-200/80 dark:border-white/[0.08]">
                        {project.features.slice(0, 3).map((feat) => (
                          <div
                            key={feat}
                            className="flex items-start gap-2.5 text-xs md:text-[13px] text-zinc-600 dark:text-zinc-300"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 w-1.5 h-1.5 rounded-full ${accentTheme.dot} shrink-0`}
                            />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white rounded-xl hover:opacity-90 shadow-sm transition-all cursor-pointer whitespace-nowrap ${accentTheme.button}`}
                      >
                        Case Study
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] rounded-xl hover:border-zinc-400 dark:hover:border-white/[0.25] transition-colors whitespace-nowrap"
                        >
                          <FaGithub className="w-3.5 h-3.5" />
                          Source Code
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Modernized GitHub Banner Card matching brand-card language */}
          <a
            href={githubLink}
            target="_blank"
            rel="noreferrer"
            className="group relative overflow-hidden flex flex-row items-center justify-between gap-3 sm:gap-5 px-4 py-3 sm:px-8 sm:py-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#1C2128] via-[#13171D] to-[#0B0E12] border border-white/[0.12] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.55)] hover:border-white/[0.28] hover:-translate-y-0.5 transition-all duration-200"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/30"
            />
            <FaGithub
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-6 sm:-right-6 sm:-bottom-8 w-24 h-24 sm:w-36 sm:h-36 text-white/[0.06] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            />

            <div className="relative z-10 flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="relative overflow-hidden inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] border border-white/70 bg-gradient-to-br from-white/[0.34] via-white/[0.12] to-white/[0.20] backdrop-blur-xl backdrop-saturate-[160%] shadow-[0_12px_24px_-10px_rgba(0,0,0,0.45),inset_0_1.5px_1.5px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(255,255,255,0.28)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.07] group-hover:-rotate-[2.5deg] shrink-0">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[2px] rounded-[11px] border border-white/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[13px] bg-gradient-to-br from-white/40 via-white/[0.06] to-transparent"
                />
                <FaGithub className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]" />
              </div>
              <div className="min-w-0">
                <div className="font-display italic text-base sm:text-2xl leading-tight font-medium text-white truncate sm:whitespace-normal">
                  <span className="sm:hidden">GitHub Repositories</span>
                  <span className="hidden sm:inline">Explore all repositories on GitHub</span>
                </div>
                <div className="hidden sm:block text-xs font-mono text-zinc-400 mt-0.5">
                  github.com/saumy-chaurasia
                </div>
              </div>
            </div>
            <span
              aria-label="Open GitHub"
              className="relative overflow-hidden z-10 inline-flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-[13px] border border-white/70 bg-gradient-to-br from-white/[0.32] via-white/[0.12] to-white/[0.20] group-hover:from-white/[0.42] group-hover:to-white/[0.26] backdrop-blur-xl backdrop-saturate-[160%] text-white text-xs font-semibold shrink-0 whitespace-nowrap shadow-[0_12px_24px_-10px_rgba(0,0,0,0.45),inset_0_1.5px_1.5px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(255,255,255,0.28)] transition-all duration-200 group-hover:-translate-y-0.5"
            >
              <span className="hidden sm:inline relative z-10 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]">
                Open GitHub
              </span>
              <ArrowUpRight className="relative z-10 w-4 h-4 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[2px] rounded-[10px] border border-white/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[12px] bg-gradient-to-br from-white/38 via-white/[0.06] to-transparent"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
