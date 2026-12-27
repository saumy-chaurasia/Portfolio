import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import { usePortfolioState } from './hooks/usePortfolioState';
import { SAUMY_SOCIAL_REDIRECTS } from './data/portfolioFacts';
import { Navbar } from './components/Navbar';
import { SafeImage } from './components/SafeImage';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ProjectModal } from './components/ProjectModal';
import { EditorDrawer } from './components/EditorDrawer';
import { ContactSection } from './components/ContactSection';
import { MosaicIntroHero } from './components/MosaicIntroHero';
import { SaumyChatbot } from './components/SaumyChatbot';

export default function App() {
  const {
    data,
    inquiries,
    selectedProject,
    modalIdx,
    setSelectedProjectId,
    editorOpen,
    setEditorOpen,
    editorTab,
    editorProjectId,
    handlePrevProject,
    handleNextProject,
    handleUpdateProfile,
    handleToggleTheme,
    handleSaveProject,
    handleDeleteProject,
    handleSubmitInquiry,
    handleDeleteInquiry,
    handleResetDefaults,
    openEditor,
  } = usePortfolioState();

  const [darkBubbles, setDarkBubbles] = useState<Record<string, boolean>>({});

  const activateBubbleDark = (id: string) => {
    setDarkBubbles((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const { profile } = data;
  const githubLink =
    profile.socials.find((s) => s.label.toLowerCase().includes('github'))?.url ||
    SAUMY_SOCIAL_REDIRECTS.github;
  const linkedinLink =
    profile.socials.find((s) => s.label.toLowerCase().includes('linkedin'))?.url ||
    SAUMY_SOCIAL_REDIRECTS.linkedin;
  const instagramLink =
    profile.socials.find((s) => s.label.toLowerCase().includes('instagram'))?.url ||
    SAUMY_SOCIAL_REDIRECTS.instagram;

  const marqueeItems = useMemo(() => {
    const excludedSkills = new Set(['tesseract ocr', 'gemini & grok ai']);
    const techSkills = profile.skills
      .filter((group) => group.title.trim().toLowerCase() !== 'tools & platforms')
      .flatMap((group) =>
        group.items.filter((item) => !excludedSkills.has(item.trim().toLowerCase()))
      );
    return [...techSkills, 'Video Editing', 'Tutor'];
  }, [profile.skills]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-[#09090B] dark:text-[#F4F4F5] transition-colors duration-200">
      {/* 1. Interactive Mosaic Portrait & 3D Project Tunnel Intro */}
      <MosaicIntroHero
        fullName={profile.fullName}
        bio={profile.heroLead}
        portraitUrl={profile.heroImageUrl}
        projects={data.projects}
        onSelectProject={(id) => setSelectedProjectId(id)}
        onExploreClick={() => scrollToElement('portfolio')}
      />

      {/* Fixed top navbar (hidden until user arrives on second page) */}
      <Navbar
        wordmark={profile.wordmark}
        theme={data.theme}
        onToggleTheme={handleToggleTheme}
        onContactClick={() => scrollToElement('contact')}
      />

      {/* Main Portfolio Shell */}
      <div id="portfolio" className="relative z-10 bg-[#FAFAFA] dark:bg-[#09090B]">
        <main>
          {/* Portrait Snapshot & Capability Speech Boxes */}
          <section
            aria-label="About Saumy Chaurasia and core capabilities"
            className="relative overflow-hidden border-b border-[#DCDCC8] bg-[linear-gradient(to_bottom,#050505_0%,#09090B_9%,#1B1B18_19%,#44433B_30%,#868577_41%,#CECEBC_52%,#F6F6E6_64%,#F1F1DF_100%)] text-[#141413] pt-16 md:pt-24 pb-0"
          >
            {/* Soft radial glow behind the cutout to seamlessly lift him off the black-to-cream horizon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 bottom-16 -translate-x-1/2 w-[520px] sm:w-[680px] h-[360px] sm:h-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,255,244,0.65)_0%,rgba(246,246,230,0)_72%)]"
            />

            <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6 md:px-10">
              {/* Centered identity header resting cleanly in the dark upper band */}
              <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 md:mb-14">
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-zinc-300">
                  <span>{profile.fullName}</span>
                  <span aria-hidden="true" className="text-zinc-500">
                    /
                  </span>
                  <span>{profile.roleLine}</span>
                  <span aria-hidden="true" className="text-zinc-500">
                    /
                  </span>
                  <span>{profile.location}</span>
                </div>
                <h2 className="font-display italic text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.08] text-white">
                  Building software that stays fast, legible, and useful.
                </h2>
              </div>

              {/* Centered transparent cutout stage with 6 speech bubbles organically surrounding Saumy */}
              <div className="relative flex flex-col items-center">
                <div className="relative w-full max-w-[1160px] min-h-[440px] sm:min-h-[520px] md:min-h-[590px] lg:min-h-[620px] flex items-end justify-center pt-4">
                  {/* Left Arc 1: CODER */}
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.coder)}
                    onClick={() => activateBubbleDark('coder')}
                    className={`hidden sm:block group bubble-float-a absolute left-[3%] sm:left-[4%] md:left-[5%] lg:left-[8%] xl:left-[10%] top-[2%] md:top-[3%] mt-0 sm:mt-1 md:mt-2 z-20 text-left w-[158px] sm:w-[176px] md:w-[208px] lg:w-[228px] xl:w-[244px] border-2 rounded-2xl px-3.5 py-3 md:px-5 md:py-4 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      darkBubbles.coder
                        ? 'bg-[#050507] border-white shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[4px_4px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.coder ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_0%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs md:text-sm font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.coder ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      CODER
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] md:text-xs leading-snug transition-colors duration-200 ${
                        darkBubbles.coder ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Java, Python, React &amp; Node.js — shipping full-stack apps end to end.
                    </p>
                    <span
                      aria-hidden="true"
                      className={`absolute -right-[9px] bottom-5 md:bottom-6 w-3.5 h-3.5 md:w-4 md:h-4 border-r-2 border-b-2 -rotate-45 transition-colors duration-200 ${
                        darkBubbles.coder
                          ? 'bg-[#050507] border-white'
                          : 'bg-white border-[#141413] group-hover:bg-[#050507] group-hover:border-white'
                      }`}
                    />
                  </button>

                  {/* Left Arc 2: Full Stack Developer */}
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.fullstack)}
                    onClick={() => activateBubbleDark('fullstack')}
                    className={`hidden sm:block group bubble-float-e absolute left-0 sm:left-[0%] md:left-[0.5%] lg:left-[1%] top-[36%] md:top-[37%] -ml-0.5 sm:ml-0 md:ml-1 z-20 text-left w-[162px] sm:w-[182px] md:w-[218px] lg:w-[244px] xl:w-[258px] border-2 rounded-2xl px-3.5 py-3 md:px-5 md:py-4 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      darkBubbles.fullstack
                        ? 'bg-[#050507] border-white shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[4px_4px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.fullstack ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_0%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs md:text-sm font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.fullstack ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      Full Stack Developer
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] md:text-xs leading-snug transition-colors duration-200 ${
                        darkBubbles.fullstack ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Building responsive UIs, REST APIs, and databases from frontend to server.
                    </p>
                    <span
                      aria-hidden="true"
                      className={`absolute -right-[9px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 border-r-2 border-t-2 rotate-45 transition-colors duration-200 ${
                        darkBubbles.fullstack
                          ? 'bg-[#050507] border-white'
                          : 'bg-white border-[#141413] group-hover:bg-[#050507] group-hover:border-white'
                      }`}
                    />
                  </button>

                  {/* Left Arc 3: TUTOR */}
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.tutor)}
                    onClick={() => activateBubbleDark('tutor')}
                    className={`hidden sm:block group bubble-float-c absolute left-[2%] sm:left-[3%] md:left-[5%] lg:left-[7%] xl:left-[9%] bottom-[6%] md:bottom-[7%] mb-1 md:mb-2 z-20 text-left w-[154px] sm:w-[172px] md:w-[204px] lg:w-[224px] xl:w-[238px] border-2 rounded-2xl px-3.5 py-3 md:px-5 md:py-4 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      darkBubbles.tutor
                        ? 'bg-[#050507] border-white shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[4px_4px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.tutor ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_0%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs md:text-sm font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.tutor ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      TUTOR
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] md:text-xs leading-snug transition-colors duration-200 ${
                        darkBubbles.tutor ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Part-time tutoring to school students alongside engineering studies.
                    </p>
                    <span
                      aria-hidden="true"
                      className={`absolute -right-[9px] top-5 md:top-6 w-3.5 h-3.5 md:w-4 md:h-4 border-r-2 border-t-2 rotate-45 transition-colors duration-200 ${
                        darkBubbles.tutor
                          ? 'bg-[#050507] border-white'
                          : 'bg-white border-[#141413] group-hover:bg-[#050507] group-hover:border-white'
                      }`}
                    />
                  </button>

                  {/* Right Arc 1: BUG HUNTER */}
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.bughunter)}
                    onClick={() => activateBubbleDark('bughunter')}
                    className={`hidden sm:block group bubble-float-b absolute right-[2%] sm:right-[3%] md:right-[4%] lg:right-[7%] xl:right-[9%] top-[7%] md:top-[8%] mt-1 md:mt-2 z-20 text-left w-[158px] sm:w-[178px] md:w-[214px] lg:w-[234px] xl:w-[248px] border-2 rounded-2xl px-3.5 py-3 md:px-5 md:py-4 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      darkBubbles.bughunter
                        ? 'bg-[#050507] text-white border-white shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white text-[#141413] border-[#141413] shadow-[4px_4px_0px_#141413] hover:bg-[#050507] hover:text-white hover:border-white hover:shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.bughunter ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_100%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs md:text-sm font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.bughunter ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      BUG HUNTER
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] md:text-xs leading-snug transition-colors duration-200 ${
                        darkBubbles.bughunter ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      DSA problem solver &amp; Bug Arena ranked achiever cracking edge cases.
                    </p>
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[9px] bottom-5 md:bottom-6 w-3.5 h-3.5 md:w-4 md:h-4 border-l-2 border-b-2 rotate-45 transition-colors duration-200 ${
                        darkBubbles.bughunter
                          ? 'bg-[#050507] border-white'
                          : 'bg-white border-[#141413] group-hover:bg-[#050507] group-hover:border-white'
                      }`}
                    />
                  </button>

                  {/* Right Arc 2: UI & UX Designer */}
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.uiux)}
                    onClick={() => activateBubbleDark('uiux')}
                    className={`hidden sm:block group bubble-float-f absolute right-0 sm:right-[0%] md:right-[0.5%] lg:right-[1%] top-[40%] md:top-[41%] mr-0 md:mr-1 z-20 text-left w-[160px] sm:w-[180px] md:w-[214px] lg:w-[238px] xl:w-[252px] border-2 rounded-2xl px-3.5 py-3 md:px-5 md:py-4 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      darkBubbles.uiux
                        ? 'bg-[#050507] text-white border-white shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white text-[#141413] border-[#141413] shadow-[4px_4px_0px_#141413] hover:bg-[#050507] hover:text-white hover:border-white hover:shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.uiux ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_100%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs md:text-sm font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.uiux ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      UI &amp; UX Designer
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] md:text-xs leading-snug transition-colors duration-200 ${
                        darkBubbles.uiux ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Crafting clean, intuitive interfaces and thoughtful user flows that feel effortless.
                    </p>
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[9px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 border-l-2 border-b-2 rotate-45 transition-colors duration-200 ${
                        darkBubbles.uiux
                          ? 'bg-[#050507] border-white'
                          : 'bg-white border-[#141413] group-hover:bg-[#050507] group-hover:border-white'
                      }`}
                    />
                  </button>

                  {/* Right Arc 3: EDITOR */}
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.editor)}
                    onClick={() => activateBubbleDark('editor')}
                    className={`hidden sm:block group bubble-float-d absolute right-[3%] sm:right-[4%] md:right-[6%] lg:right-[8%] xl:right-[10%] bottom-[10%] md:bottom-[11%] mb-1 z-20 text-left w-[154px] sm:w-[172px] md:w-[204px] lg:w-[224px] xl:w-[238px] border-2 rounded-2xl px-3.5 py-3 md:px-5 md:py-4 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      darkBubbles.editor
                        ? 'bg-[#050507] border-white shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[4px_4px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[4px_4px_0px_rgba(255,255,255,0.92),0_12px_28px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.editor ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_100%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs md:text-sm font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.editor ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      EDITOR
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] md:text-xs leading-snug transition-colors duration-200 ${
                        darkBubbles.editor ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Pro-level video editor &amp; GFG SRMCEM Social Media Head crafting tech reels.
                    </p>
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[9px] top-5 md:top-6 w-3.5 h-3.5 md:w-4 md:h-4 border-l-2 border-t-2 -rotate-45 transition-colors duration-200 ${
                        darkBubbles.editor
                          ? 'bg-[#050507] border-white'
                          : 'bg-white border-[#141413] group-hover:bg-[#050507] group-hover:border-white'
                      }`}
                    />
                  </button>

                  {/* Horizontally Centered Background-Removed Portrait Cutout */}
                  <div className="relative z-10 mx-auto w-[270px] sm:w-[300px] md:w-[350px] lg:w-[390px] xl:w-[410px] flex items-end justify-center select-none pointer-events-none">
                    <SafeImage
                      src="/assets/aistudio/my_photo_cutout.png?v=5"
                      alt={profile.heroImageAlt}
                      fallbackTitle={profile.fullName}
                      className="block w-full h-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(20,20,19,0.22)]"
                    />
                  </div>
                </div>

                {/* Balanced 3x2 animated speech bubbles on narrow phones (< 640px) */}
                <div className="grid grid-cols-2 gap-3 w-full max-w-[440px] mt-4 mb-6 sm:hidden">
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.coder)}
                    onClick={() => activateBubbleDark('coder')}
                    className={`group bubble-float-a relative text-left border-2 rounded-2xl px-3.5 py-3 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                      darkBubbles.coder
                        ? 'bg-[#050507] border-white shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[3px_3px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.coder ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_0%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.coder ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      CODER
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] leading-snug transition-colors duration-200 ${
                        darkBubbles.coder ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Java, Python, React &amp; Node.js full-stack apps.
                    </p>
                  </button>
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.bughunter)}
                    onClick={() => activateBubbleDark('bughunter')}
                    className={`group bubble-float-b mt-1 relative text-left border-2 rounded-2xl px-3.5 py-3 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                      darkBubbles.bughunter
                        ? 'bg-[#050507] text-white border-white shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white text-[#141413] border-[#141413] shadow-[3px_3px_0px_#141413] hover:bg-[#050507] hover:text-white hover:border-white hover:shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.bughunter ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_100%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.bughunter ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      BUG HUNTER
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] leading-snug transition-colors duration-200 ${
                        darkBubbles.bughunter ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      DSA solver &amp; Bug Arena achiever.
                    </p>
                  </button>
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.fullstack)}
                    onClick={() => activateBubbleDark('fullstack')}
                    className={`group bubble-float-e relative text-left border-2 rounded-2xl px-3.5 py-3 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                      darkBubbles.fullstack
                        ? 'bg-[#050507] border-white shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[3px_3px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.fullstack ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_0%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.fullstack ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      Full Stack Developer
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] leading-snug transition-colors duration-200 ${
                        darkBubbles.fullstack ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      UIs, REST APIs &amp; databases end to end.
                    </p>
                  </button>
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.uiux)}
                    onClick={() => activateBubbleDark('uiux')}
                    className={`group bubble-float-f mt-1 relative text-left border-2 rounded-2xl px-3.5 py-3 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                      darkBubbles.uiux
                        ? 'bg-[#050507] border-white shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[3px_3px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.uiux ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_100%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.uiux ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      UI &amp; UX Designer
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] leading-snug transition-colors duration-200 ${
                        darkBubbles.uiux ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Clean, intuitive interfaces &amp; user flows.
                    </p>
                  </button>
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.tutor)}
                    onClick={() => activateBubbleDark('tutor')}
                    className={`group bubble-float-c relative text-left border-2 rounded-2xl px-3.5 py-3 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                      darkBubbles.tutor
                        ? 'bg-[#050507] border-white shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[3px_3px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.tutor ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_0%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.tutor ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      TUTOR
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] leading-snug transition-colors duration-200 ${
                        darkBubbles.tutor ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Part-time tutoring to school students alongside engineering studies.
                    </p>
                  </button>
                  <button
                    type="button"
                    aria-pressed={Boolean(darkBubbles.editor)}
                    onClick={() => activateBubbleDark('editor')}
                    className={`group bubble-float-d mt-1 relative text-left border-2 rounded-2xl px-3.5 py-3 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                      darkBubbles.editor
                        ? 'bg-[#050507] border-white shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                        : 'bg-white border-[#141413] shadow-[3px_3px_0px_#141413] hover:bg-[#050507] hover:border-white hover:shadow-[3px_3px_0px_rgba(255,255,255,0.92),0_10px_22px_-8px_rgba(37,99,235,0.45)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden transition-opacity duration-200 ${
                        darkBubbles.editor ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <span className="absolute inset-0 bg-[radial-gradient(125%_115%_at_100%_0%,rgba(59,130,246,0.58)_0%,rgba(37,99,235,0.24)_38%,rgba(10,16,32,0.06)_70%,transparent_100%)]" />
                    </span>
                    <div
                      className={`relative z-10 font-heading text-xs font-bold tracking-[-0.01em] transition-colors duration-200 ${
                        darkBubbles.editor ? 'text-white' : 'text-[#141413] group-hover:text-white'
                      }`}
                    >
                      EDITOR
                    </div>
                    <p
                      className={`relative z-10 mt-1 text-[11px] leading-snug transition-colors duration-200 ${
                        darkBubbles.editor ? 'text-white/90' : 'text-[#4E4E47] group-hover:text-white/90'
                      }`}
                    >
                      Pro video editor &amp; tech reel creator.
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom bar on cream canvas: Quick actions & academic credential */}
            <div className="relative z-20 border-t border-[#DCDCC8] bg-[#F2F2E1]/85">
              <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#141413] rounded-lg hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                  >
                    GitHub Profile
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={linkedinLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0A66C2] rounded-lg hover:bg-[#004182] transition-colors whitespace-nowrap"
                  >
                    LinkedIn Profile
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {profile.stats
                  .filter(
                    (stat) =>
                      !/featured github projects|google cloud skill badges|college leadership roles/i.test(
                        stat.label
                      )
                  )
                  .slice(0, 1)
                  .map((stat) => (
                    <div key={stat.label} className="sm:text-right space-y-0.5">
                      <div className="font-display text-2xl font-semibold tracking-[-0.02em] tabular-nums text-[#141413]">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-[#52524C] whitespace-nowrap">
                        {stat.label}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>

          {/* Ambient marquee divider */}
          <div
            aria-hidden="true"
            className="marquee-wrapper overflow-hidden border-b border-zinc-200 dark:border-white/[0.08] py-4 bg-zinc-100/70 dark:bg-[#0C0C0F]"
          >
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {marqueeItems.map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="flex items-center text-xs font-mono text-zinc-500 dark:text-zinc-400 whitespace-nowrap"
                    >
                      <span className="px-6">{item}</span>
                      <span className="text-[#3B82F6]" aria-hidden="true">
                        /
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* 2. Featured Projects Showcase */}
          <ProjectsSection
            projects={data.projects}
            githubLink={githubLink}
            onSelectProject={(id) => setSelectedProjectId(id)}
          />

          {/* 3. Technical Skills & Education */}
          <SkillsSection skills={profile.skills} education={profile.education} />

          {/* 4. Leadership, Beyond Code & Credentials */}
          <section
            id="experience"
            className="scroll-mt-16 py-20 md:py-28 border-t border-zinc-200 dark:border-white/[0.08]"
          >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
                <LeadershipSection
                  experience={profile.experience}
                  interests={profile.interests}
                />
                <AchievementsSection achievements={profile.achievements} />
              </div>

              {/* LinkedIn Banner Card matching GitHub banner style */}
              <a
                href={linkedinLink}
                target="_blank"
                rel="noreferrer"
                className="mt-8 sm:mt-10 group relative overflow-hidden flex flex-row items-center justify-between gap-3 sm:gap-5 px-4 py-3 sm:px-8 sm:py-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0A66C2] via-[#084F97] to-[#043466] border border-white/[0.15] shadow-[0_14px_34px_-16px_rgba(10,102,194,0.45)] hover:border-white/[0.3] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/30"
                />
                <FaLinkedin
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -bottom-6 sm:-right-6 sm:-bottom-8 w-24 h-24 sm:w-36 sm:h-36 text-white/[0.08] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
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
                    <FaLinkedin className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 text-white drop-shadow-[0_2px_6px_rgba(4,52,102,0.55)]" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display italic text-base sm:text-2xl leading-tight font-medium text-white truncate sm:whitespace-normal">
                      <span className="sm:hidden">Connect on LinkedIn</span>
                      <span className="hidden sm:inline">Connect &amp; view credentials on LinkedIn</span>
                    </div>
                    <div className="hidden sm:block text-xs font-mono text-white/80 mt-0.5">
                      linkedin.com/in/saumy-chaurasia
                    </div>
                  </div>
                </div>
                <span
                  aria-label="Open LinkedIn"
                  className="relative overflow-hidden z-10 inline-flex items-center justify-center gap-1.5 w-10 h-10 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-[13px] border border-white/70 bg-gradient-to-br from-white/[0.32] via-white/[0.12] to-white/[0.20] group-hover:from-white/[0.42] group-hover:to-white/[0.26] backdrop-blur-xl backdrop-saturate-[160%] text-white text-xs font-semibold shrink-0 whitespace-nowrap shadow-[0_12px_24px_-10px_rgba(0,0,0,0.45),inset_0_1.5px_1.5px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(255,255,255,0.28)] transition-all duration-200 group-hover:-translate-y-0.5"
                >
                  <span className="hidden sm:inline relative z-10 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]">
                    Open LinkedIn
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
          </section>

          {/* 5. Contact Section */}
          <ContactSection profile={profile} onSubmitInquiry={handleSubmitInquiry} />
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-zinc-200 dark:border-white/[0.08] py-10 bg-white dark:bg-[#09090B]">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="tabular-nums">
              © 2026 {profile.fullName} · {profile.location}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-[#09090B] dark:hover:text-[#F4F4F5] transition-colors cursor-pointer"
              >
                Back to intro
              </button>
              <a
                href="#projects"
                className="hover:text-[#09090B] dark:hover:text-[#F4F4F5] transition-colors"
              >
                Projects
              </a>
              <a
                href="#skills"
                className="hover:text-[#09090B] dark:hover:text-[#F4F4F5] transition-colors"
              >
                Skills
              </a>
              <button
                type="button"
                onClick={() => handleToggleTheme(data.theme === 'dark' ? 'light' : 'dark')}
                className="hover:text-[#09090B] dark:hover:text-[#F4F4F5] font-medium transition-colors cursor-pointer"
              >
                {data.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </div>
        </footer>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onEditProject={(projectId) => openEditor('projects', projectId)}
        currentIndex={modalIdx}
        totalCount={data.projects.length}
      />

      <EditorDrawer
        open={editorOpen}
        initialTab={editorTab}
        initialProjectId={editorProjectId}
        data={data}
        inquiries={inquiries}
        onClose={() => setEditorOpen(false)}
        onUpdateProfile={handleUpdateProfile}
        onToggleTheme={handleToggleTheme}
        onSaveProject={handleSaveProject}
        onDeleteProject={handleDeleteProject}
        onDeleteInquiry={handleDeleteInquiry}
        onResetDefaults={handleResetDefaults}
      />

      <SaumyChatbot linkedinUrl={linkedinLink} instagramUrl={instagramLink} />
    </div>
  );
}
