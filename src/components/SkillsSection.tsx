import { ArrowUpRight } from 'lucide-react';
import { getSkillMeta } from '../data/skillMeta';
import { EducationItem, SkillGroup } from '../types/portfolio';
import { PythonSkillIcon } from './SkillBrandIcons';

interface SkillsSectionProps {
  skills: SkillGroup[];
  education: EducationItem;
}

const ACRYLIC_ICON_STYLES: Record<string, string> = {
  java: 'text-white drop-shadow-[0_2px_6px_rgba(124,45,18,0.55)]',
  python: 'drop-shadow-[0_2px_5px_rgba(15,23,42,0.42)]',
  javascript: 'text-[#18181B] drop-shadow-[0_1.5px_3px_rgba(255,255,255,0.4)]',
  typescript: 'text-white drop-shadow-[0_2px_6px_rgba(30,58,138,0.55)]',
  html: 'text-white drop-shadow-[0_2px_6px_rgba(124,45,18,0.55)]',
  css: 'text-white drop-shadow-[0_2px_7px_rgba(29,78,216,0.6)]',
  tailwind: 'text-white drop-shadow-[0_2px_6px_rgba(14,116,144,0.55)]',
  react: 'text-[#67E8F9] drop-shadow-[0_2px_8px_rgba(6,182,212,0.6)]',
  node: 'text-white drop-shadow-[0_2px_6px_rgba(20,83,45,0.55)]',
  express: 'text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]',
  flask: 'text-white drop-shadow-[0_2px_6px_rgba(15,23,42,0.55)]',
  bootstrap: 'text-white drop-shadow-[0_2px_6px_rgba(76,29,149,0.55)]',
  mongo: 'text-[#4ADE80] drop-shadow-[0_2px_7px_rgba(0,0,0,0.45)]',
  mysql: 'text-white drop-shadow-[0_2px_6px_rgba(12,74,110,0.55)]',
  indexeddb: 'text-white drop-shadow-[0_2px_6px_rgba(120,53,15,0.55)]',
  opencv: 'text-white drop-shadow-[0_2px_6px_rgba(49,46,129,0.55)]',
};

function getAcrylicIconClass(skill: string): string {
  const s = skill.trim().toLowerCase();
  if (s === 'java') return ACRYLIC_ICON_STYLES.java;
  if (s.includes('python')) return ACRYLIC_ICON_STYLES.python;
  if (s.includes('javascript')) return ACRYLIC_ICON_STYLES.javascript;
  if (s.includes('typescript')) return ACRYLIC_ICON_STYLES.typescript;
  if (s.includes('html')) return ACRYLIC_ICON_STYLES.html;
  if (s.includes('tailwind')) return ACRYLIC_ICON_STYLES.tailwind;
  if (s.includes('css')) return ACRYLIC_ICON_STYLES.css;
  if (s.includes('react')) return ACRYLIC_ICON_STYLES.react;
  if (s.includes('node')) return ACRYLIC_ICON_STYLES.node;
  if (s.includes('express')) return ACRYLIC_ICON_STYLES.express;
  if (s.includes('flask')) return ACRYLIC_ICON_STYLES.flask;
  if (s.includes('bootstrap')) return ACRYLIC_ICON_STYLES.bootstrap;
  if (s.includes('mongo')) return ACRYLIC_ICON_STYLES.mongo;
  if (s.includes('mysql') || s === 'sql') return ACRYLIC_ICON_STYLES.mysql;
  if (s.includes('indexeddb')) return ACRYLIC_ICON_STYLES.indexeddb;
  if (s.includes('opencv')) return ACRYLIC_ICON_STYLES.opencv;
  return 'text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)]';
}

export function SkillsSection({ skills, education }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="scroll-mt-16 py-20 md:py-28 border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-100/50 dark:bg-[#0C0C0F]"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="space-y-2 mb-12">
          <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            Stack &amp; Foundation
          </p>
          <h2 className="font-display italic text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5]">
            Technical Skills
          </h2>
        </div>

        {/* Horizontal category sections, each with polished individual skill cards */}
        <div className="space-y-12">
          {skills
            .filter((group) => !/tools\s*&\s*platforms/i.test(group.title))
            .map((group) => {
              const filteredItems = group.items.filter(
                (skill) => !/tesseract\s*ocr|gemini\s*&\s*grok\s*ai/i.test(skill)
              );
              const description = /ocr\s+and\s+llm/i.test(group.description)
                ? 'Relational, document, and offline browser storage paired with practical computer vision tooling.'
                : group.description;

              return (
                <div
                  key={group.number}
                  className="border-t border-zinc-200 dark:border-white/[0.08] pt-9 space-y-6"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs tabular-nums text-[#2563EB] dark:text-[#3B82F6]">
                          {group.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-[1px] w-6 bg-zinc-300 dark:bg-white/20"
                        />
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                          {filteredItems.length} skills
                        </span>
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl font-medium tracking-[-0.015em] text-[#09090B] dark:text-[#F4F4F5]">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-md md:text-right">
                      {description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                    {filteredItems.map((skill, idx) => {
                      const meta = getSkillMeta(skill);
                      const LogoIcon = meta.Icon;
                      return (
                        <div
                          key={skill}
                          className={`group relative overflow-hidden rounded-2xl border shadow-[0_6px_18px_-10px_rgba(0,0,0,0.28)] hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.42)] transition-all duration-200 hover:-translate-y-1 p-4 sm:p-5 flex flex-col justify-between gap-3 sm:gap-6 aspect-square sm:aspect-auto min-h-0 sm:min-h-[138px] ${meta.cardBg}`}
                        >
                          {/* Subtle glossy diagonal sheen */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/35"
                          />

                          {/* Subtle background watermark logo */}
                          <LogoIcon
                            aria-hidden="true"
                            className={`pointer-events-none absolute -right-3 -bottom-3 w-20 h-20 sm:w-24 sm:h-24 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${meta.watermarkClass}`}
                          />

                          <div className="relative z-10 flex items-start justify-between gap-2">
                            <div
                              className="relative overflow-hidden inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] border border-white/70 bg-gradient-to-br from-white/[0.34] via-white/[0.12] to-white/[0.20] backdrop-blur-xl backdrop-saturate-[160%] shadow-[0_12px_24px_-10px_rgba(0,0,0,0.42),inset_0_1.5px_1.5px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(255,255,255,0.28)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.07] group-hover:-rotate-[2.5deg]"
                            >
                              {/* Inner refractive beveled glass rim */}
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-[2px] rounded-[11px] border border-white/45"
                              />
                              {/* Soft top-left glass specular sheen */}
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 rounded-[13px] bg-gradient-to-br from-white/40 via-white/[0.06] to-transparent"
                              />
                              {skill.trim().toLowerCase().includes('python') ? (
                                <PythonSkillIcon
                                  colored
                                  className={`relative z-10 w-6 h-6 sm:w-[26px] sm:h-[26px] ${getAcrylicIconClass(skill)}`}
                                />
                              ) : (
                                <LogoIcon
                                  className={`relative z-10 w-6 h-6 sm:w-[26px] sm:h-[26px] ${getAcrylicIconClass(skill)}`}
                                />
                              )}
                            </div>
                            <span className={`font-mono text-[10px] tabular-nums pt-0.5 ${meta.numClass}`}>
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>

                          <div className="relative z-10 space-y-0.5">
                            <div className={`text-[14px] sm:text-[15px] font-semibold tracking-[-0.01em] leading-tight sm:leading-snug ${meta.titleClass}`}>
                              {skill}
                            </div>
                            <div className={`text-[10px] sm:text-[11px] font-mono ${meta.subClass}`}>
                              {meta.role}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
        </div>

        {/* Education Banner Card with uploaded SRMCEM campus image matched to natural banner ratio */}
        <div className="mt-12 group relative overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-white/15 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.35)] min-h-[270px] sm:min-h-[300px] md:min-h-0 md:aspect-[1792/506] p-6 sm:p-8 md:p-10 flex items-center">
          {/* Full-bleed uncropped SRMCEM campus photo */}
          <img
            src="/assets/aistudio/gemini_566b65be.webp"
            alt="Shri Ramswaroop Memorial College of Engineering and Management campus"
            loading="lazy"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Crisp top hairline highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/30"
          />
          {/* Soft localized shadow strictly behind the left education text block */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[85%] sm:w-[68%] md:w-[58%] bg-gradient-to-r from-black/80 via-black/48 to-transparent"
          />

          <div className="relative z-10 max-w-[460px] space-y-3.5 pr-4 drop-shadow-[0_6px_18px_rgba(0,0,0,0.9)]">
            <div className="flex items-center gap-3.5">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.45)] ring-1 ring-white/50 shrink-0 overflow-hidden">
                <img
                  src="/assets/aistudio/srm_logo_83da0b78.jpg"
                  alt="Shri Ramswaroop Memorial College of Engineering and Management logo"
                  loading="lazy"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div className="space-y-0.5">
                <span className="font-mono text-xs font-semibold text-amber-300 uppercase tracking-[0.08em] [text-shadow:0_2px_6px_rgba(0,0,0,1),0_4px_18px_rgba(0,0,0,0.98),0_8px_28px_rgba(0,0,0,0.9)]">
                  Education
                </span>
                <div className="font-mono text-sm font-semibold tabular-nums text-white [text-shadow:0_2px_6px_rgba(0,0,0,1),0_4px_18px_rgba(0,0,0,0.98),0_8px_28px_rgba(0,0,0,0.9)]">
                  {education.period}
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-lg sm:text-xl md:text-[22px] font-semibold leading-snug text-white [text-shadow:0_2px_8px_rgba(0,0,0,1),0_5px_22px_rgba(0,0,0,0.98),0_10px_32px_rgba(0,0,0,0.92)]">
                {education.institution}
              </h3>
              <p className="text-sm font-medium text-white [text-shadow:0_2px_6px_rgba(0,0,0,1),0_4px_18px_rgba(0,0,0,0.98),0_8px_26px_rgba(0,0,0,0.9)]">
                {education.degree}
              </p>
            </div>
          </div>
          <a
            href="https://srmcem.ac.in/"
            target="_blank"
            rel="noreferrer"
            aria-label="Open SRMCEM official website"
            title="Open SRMCEM official website"
            className="absolute bottom-5 right-5 z-20 inline-flex items-center justify-center p-1.5 rounded-lg text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <ArrowUpRight className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
