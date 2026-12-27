import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pencil, X } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
import { getSkillMeta } from '../data/skillMeta';
import { SafeImage } from './SafeImage';
import { SpecimenVisual } from './SpecimenVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onEditProject: (projectId: string) => void;
  currentIndex: number;
  totalCount: number;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  onEditProject,
  currentIndex,
  totalCount,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const hasVideo =
    Boolean(project.videoUrl) ||
    project.id === 'k4kissan' ||
    project.id === 'medilens-ai' ||
    project.id === 'dukan-dost';

  const mediaAspectClass =
    project.id === 'k4kissan'
      ? 'aspect-[1280/648] bg-black'
      : project.id === 'medilens-ai'
        ? 'aspect-[1080/544] bg-black'
        : project.id === 'dukan-dost'
          ? 'aspect-[1080/546] bg-black'
          : project.videoUrl
            ? 'aspect-video bg-black'
            : 'aspect-[16/10] bg-zinc-100 dark:bg-[#18181B]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 md:p-8 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1040px] max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-white/[0.1] text-[#09090B] dark:text-[#F4F4F5] shadow-2xl animate-slide-up-soft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-white/95 dark:bg-[#111113]/95 backdrop-blur-md border-b border-zinc-200 dark:border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            <span>
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-sans">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onEditProject(project.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-[#09090B] dark:hover:text-[#F4F4F5] rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#09090B] dark:text-[#F4F4F5] hover:bg-zinc-100 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 md:px-10 py-7 md:py-9 space-y-9">
          {/* Compact Media Window + Larger Description Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-9 items-center">
            <div className="lg:col-span-6">
              <div
                className={`w-full max-w-[520px] mx-auto ${mediaAspectClass} rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.1] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.42)]`}
              >
                {hasVideo ? (
                  <video
                    src={
                      project.id === 'k4kissan'
                        ? '/assets/aistudio/k4kissan_demo_web.mp4?v=3'
                        : project.id === 'medilens-ai'
                          ? '/assets/aistudio/medilens_demo_web.mp4?v=2'
                          : project.id === 'dukan-dost'
                            ? '/assets/aistudio/dukandost_demo_web.mp4?v=2'
                            : project.videoUrl || ''
                    }
                    poster={
                      project.id === 'k4kissan'
                        ? '/assets/aistudio/k4kissan_poster.jpg'
                        : project.id === 'medilens-ai'
                          ? '/assets/aistudio/medilens_poster.jpg'
                          : project.id === 'dukan-dost'
                            ? '/assets/aistudio/dukandost_poster.jpg'
                            : project.imageUrl
                    }
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-contain block"
                  />
                ) : project.visualType === 'specimen' ? (
                  <SpecimenVisual title={project.title} />
                ) : (
                  <SafeImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-3">
                <h2
                  id="case-study-title"
                  className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#09090B] dark:text-[#F4F4F5]"
                >
                  {project.title}
                </h2>
                <p className="text-base sm:text-lg md:text-[19px] leading-relaxed font-normal text-zinc-700 dark:text-zinc-200">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 border-t border-zinc-200 dark:border-white/[0.08] text-sm">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
                    Format
                  </span>
                  <div className="mt-0.5 font-medium text-[#09090B] dark:text-[#F4F4F5]">
                    {project.projectType} · {project.client}
                  </div>
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
                    Role
                  </span>
                  <div className="mt-0.5 font-medium text-[#09090B] dark:text-[#F4F4F5]">
                    {project.role}
                  </div>
                </div>
              </div>

              {project.liveUrl && (
                <div className="pt-1">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] dark:bg-[#3B82F6] rounded-xl hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                  >
                    View on GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Individual Tech Stack Mini Cards */}
          {project.deliverables.length > 0 && (
            <div className="space-y-3.5 pt-6 border-t border-zinc-200 dark:border-white/[0.08]">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                Tech Stack
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {project.deliverables.map((tech, idx) => {
                  const meta = getSkillMeta(tech);
                  const TechIcon = meta.Icon;

                  return (
                    <div
                      key={tech}
                      className={`group relative overflow-hidden rounded-xl border shadow-[0_8px_18px_-10px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_26px_-12px_rgba(0,0,0,0.42)] transition-all duration-200 hover:-translate-y-0.5 p-3.5 flex flex-col justify-between gap-2.5 min-h-[94px] ${meta.cardBg}`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/30"
                      />
                      <TechIcon
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-2.5 -bottom-2.5 w-14 h-14 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${meta.watermarkClass}`}
                      />

                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <div
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-transform duration-200 group-hover:scale-105 ${meta.chipClass}`}
                        >
                          <TechIcon className={`w-4 h-4 ${meta.iconClass}`} />
                        </div>
                        <span className={`font-mono text-[9px] tabular-nums pt-0.5 ${meta.numClass}`}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="relative z-10 space-y-0.5">
                        <div className={`text-[13.5px] font-semibold tracking-[-0.01em] leading-snug ${meta.titleClass}`}>
                          {tech}
                        </div>
                        <div className={`text-[10px] font-mono ${meta.subClass}`}>
                          {meta.role}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {project.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-zinc-200 dark:border-white/[0.08]">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] tabular-nums text-[#09090B] dark:text-[#F4F4F5]">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#F4F4F5]">
                01. The Problem
              </h3>
              <p className="text-[15px] md:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#F4F4F5]">
                02. Outcome
              </h3>
              <p className="text-[15px] md:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.outcome}
              </p>
            </div>
          </div>

          {project.features && project.features.length > 0 && (
            <div className="space-y-3 pt-6 border-t border-zinc-200 dark:border-white/[0.08]">
              <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#F4F4F5]">
                03. Key Features
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm md:text-[15px] text-zinc-600 dark:text-zinc-300"
                  >
                    <span className="mt-0.5 text-[#3B82F6] shrink-0" aria-hidden="true">
                      –
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {totalCount > 1 && (
            <div className="pt-6 border-t border-zinc-200 dark:border-white/[0.08] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-2 py-2 px-3 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-[#09090B] dark:hover:text-[#F4F4F5] rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 py-2 px-3 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-[#09090B] dark:hover:text-[#F4F4F5] rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
              >
                Next project
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
