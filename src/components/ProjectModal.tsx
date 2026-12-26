import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pencil, X } from 'lucide-react';
import { PortfolioProject } from '../types/portfolio';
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
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-white/95 dark:bg-[#111113]/95 backdrop-blur-md border-b border-zinc-200 dark:border-white/[0.08]">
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

        {/* Media showcase */}
        <div className="w-full aspect-[16/9] bg-zinc-100 dark:bg-[#18181B] overflow-hidden border-b border-zinc-200 dark:border-white/[0.06]">
          {project.videoUrl || project.id === 'k4kissan' || project.id === 'medilens-ai' ? (
            <video
              src={
                project.id === 'k4kissan'
                  ? '/assets/aistudio/k4kissan_demo_web.mp4?v=2'
                  : project.id === 'medilens-ai'
                    ? '/assets/aistudio/medilens_demo_web.mp4?v=1'
                    : project.videoUrl || ''
              }
              poster={
                project.id === 'k4kissan'
                  ? '/assets/aistudio/k4kissan_poster.jpg'
                  : project.id === 'medilens-ai'
                    ? '/assets/aistudio/medilens_poster.jpg'
                    : project.imageUrl
              }
              controls
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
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

        {/* Body */}
        <div className="px-6 md:px-10 py-8 md:py-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8 space-y-4">
              <h2
                id="case-study-title"
                className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#09090B] dark:text-[#F4F4F5]"
              >
                {project.title}
              </h2>
              <p className="text-base md:text-[17px] leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-[64ch]">
                {project.description}
              </p>
            </div>

            <dl className="md:col-span-4 space-y-4 text-sm border-t md:border-t-0 md:border-l border-zinc-200 dark:border-white/[0.08] pt-5 md:pt-0 md:pl-8">
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-500">Format</dt>
                <dd className="mt-0.5 font-medium text-[#09090B] dark:text-[#F4F4F5]">
                  {project.projectType} · {project.client}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-500">Role</dt>
                <dd className="mt-0.5 font-medium text-[#09090B] dark:text-[#F4F4F5]">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-500">Stack</dt>
                <dd className="mt-0.5 text-zinc-600 dark:text-zinc-300">
                  {project.deliverables.join(' · ')}
                </dd>
              </div>
              {project.liveUrl && (
                <div className="pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] dark:bg-[#3B82F6] rounded-lg hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                  >
                    View on GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </dl>
          </div>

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
              <p className="text-sm md:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#F4F4F5]">
                02. Outcome
              </h3>
              <p className="text-sm md:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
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
                    className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300"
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
