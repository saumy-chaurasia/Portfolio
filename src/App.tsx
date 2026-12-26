import { useState, useEffect, useMemo, type ComponentType } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  FaBullhorn,
  FaChalkboardUser,
  FaDatabase,
  FaFilm,
  FaGithub,
  FaGraduationCap,
  FaJava,
  FaMasksTheater,
  FaRocket,
  FaTrophy,
  FaVideo,
} from 'react-icons/fa6';
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiFlask,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpencv,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import {
  DEFAULT_PORTFOLIO_DATA,
  INQUIRIES_STORAGE_KEY,
  PORTFOLIO_STORAGE_KEY,
} from './data/defaultPortfolio';
import {
  InquiryMessage,
  PortfolioData,
  PortfolioProfile,
  PortfolioProject,
} from './types/portfolio';
import { Navbar } from './components/Navbar';
import { SafeImage } from './components/SafeImage';
import { SpecimenVisual } from './components/SpecimenVisual';
import { ProjectModal } from './components/ProjectModal';
import { EditorDrawer } from './components/EditorDrawer';
import { ContactSection } from './components/ContactSection';
import { MosaicIntroHero } from './components/MosaicIntroHero';
import { ScrollScrubVideo } from './components/ScrollScrubVideo';

const MARQUEE_ITEMS = [
  'K4kissan',
  'MediLens AI',
  'Dukan-Dost',
  'Java & Python',
  'React & Node.js',
  'Smart India Hackathon 2026',
];

interface SkillVisualMeta {
  Icon: ComponentType<{ className?: string }>;
  role: string;
  cardBg: string;
  chipClass: string;
  iconClass: string;
  titleClass: string;
  subClass: string;
  numClass: string;
  watermarkClass: string;
}

const DARK_LIGHT_DEFAULTS = {
  chipClass: 'bg-white/15 border-white/25 backdrop-blur-sm',
  iconClass: 'text-white',
  titleClass: 'text-white',
  subClass: 'text-white/80',
  numClass: 'text-white/60',
  watermarkClass: 'text-white/[0.10]',
};

const SKILL_META: Record<string, SkillVisualMeta> = {
  Java: {
    Icon: FaJava,
    role: 'OOP & DSA',
    cardBg: 'bg-gradient-to-br from-[#F07818] to-[#C83E1B] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  Python: {
    Icon: SiPython,
    role: 'Backend & AI',
    cardBg: 'bg-gradient-to-br from-[#3776AB] to-[#244E74] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
    iconClass: 'text-[#FFD43B]',
  },
  'JavaScript (ES6+)': {
    Icon: SiJavascript,
    role: 'Web Logic',
    cardBg: 'bg-gradient-to-br from-[#F7DF1E] to-[#E5C900] border-black/10',
    chipClass: 'bg-black/10 border-black/15',
    iconClass: 'text-[#141414]',
    titleClass: 'text-[#141414]',
    subClass: 'text-[#141414]/75',
    numClass: 'text-[#141414]/55',
    watermarkClass: 'text-[#141414]/[0.09]',
  },
  TypeScript: {
    Icon: SiTypescript,
    role: 'Typed JS',
    cardBg: 'bg-gradient-to-br from-[#3178C6] to-[#1F538E] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  HTML5: {
    Icon: SiHtml5,
    role: 'Semantic Markup',
    cardBg: 'bg-gradient-to-br from-[#E34F26] to-[#BA3614] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  CSS3: {
    Icon: SiCss,
    role: 'Layout & Motion',
    cardBg: 'bg-gradient-to-br from-[#2965F1] to-[#1552A8] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'React.js': {
    Icon: SiReact,
    role: 'UI Library',
    cardBg: 'bg-gradient-to-br from-[#0E7490] to-[#083D4F] border-[#61DAFB]/30',
    ...DARK_LIGHT_DEFAULTS,
    iconClass: 'text-[#61DAFB]',
  },
  'Node.js': {
    Icon: SiNodedotjs,
    role: 'JS Runtime',
    cardBg: 'bg-gradient-to-br from-[#3C873A] to-[#235722] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'Express.js': {
    Icon: SiExpress,
    role: 'REST APIs',
    cardBg: 'bg-gradient-to-br from-[#27272A] to-[#0F0F11] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  Flask: {
    Icon: SiFlask,
    role: 'Python API',
    cardBg: 'bg-gradient-to-br from-[#334155] to-[#182230] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'Tailwind CSS': {
    Icon: SiTailwindcss,
    role: 'Utility Styling',
    cardBg: 'bg-gradient-to-br from-[#06B6D4] to-[#0E7490] border-white/20',
    ...DARK_LIGHT_DEFAULTS,
  },
  Bootstrap: {
    Icon: SiBootstrap,
    role: 'UI Framework',
    cardBg: 'bg-gradient-to-br from-[#7952B3] to-[#4E317A] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  MongoDB: {
    Icon: SiMongodb,
    role: 'Document DB',
    cardBg: 'bg-gradient-to-br from-[#00684A] to-[#004430] border-[#00ED64]/25',
    ...DARK_LIGHT_DEFAULTS,
    iconClass: 'text-[#00ED64]',
  },
  MySQL: {
    Icon: SiMysql,
    role: 'Relational DB',
    cardBg: 'bg-gradient-to-br from-[#00758F] to-[#004F61] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  IndexedDB: {
    Icon: FaDatabase,
    role: 'Offline Storage',
    cardBg: 'bg-gradient-to-br from-[#D97706] to-[#9A4E04] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  OpenCV: {
    Icon: SiOpencv,
    role: 'Computer Vision',
    cardBg: 'bg-gradient-to-br from-[#5C3EE8] to-[#39229F] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
};

function getSkillMeta(skill: string): SkillVisualMeta {
  return (
    SKILL_META[skill] ?? {
      Icon: FaDatabase,
      role: 'Core Tech',
      cardBg: 'bg-gradient-to-br from-[#27272A] to-[#111113] border-white/15',
      ...DARK_LIGHT_DEFAULTS,
    }
  );
}

function loadPortfolioData(): PortfolioData {
  try {
    const raw = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as PortfolioData;
    if (!parsed?.profile?.skills || !Array.isArray(parsed?.projects)) return DEFAULT_PORTFOLIO_DATA;
    return parsed;
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

function loadInquiries(): InquiryMessage[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(loadPortfolioData);
  const [inquiries, setInquiries] = useState<InquiryMessage[]>(loadInquiries);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<'profile' | 'projects' | 'inbox'>('profile');
  const [editorProjectId, setEditorProjectId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (data.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [data.theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [inquiries]);

  useEffect(() => {
    if (data.profile.fullName) {
      document.title = `${data.profile.fullName} — ${data.profile.roleLine}`;
    }
  }, [data.profile.fullName, data.profile.roleLine]);

  const selectedIndex = useMemo(
    () => data.projects.findIndex((p) => p.id === selectedProjectId),
    [data.projects, selectedProjectId]
  );

  const selectedProject = selectedIndex >= 0 ? data.projects[selectedIndex] : null;
  const modalIdx = Math.max(0, selectedIndex);

  const handlePrevProject = () => {
    if (data.projects.length === 0) return;
    const prevIdx = (modalIdx - 1 + data.projects.length) % data.projects.length;
    setSelectedProjectId(data.projects[prevIdx].id);
  };

  const handleNextProject = () => {
    if (data.projects.length === 0) return;
    const nextIdx = (modalIdx + 1) % data.projects.length;
    setSelectedProjectId(data.projects[nextIdx].id);
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleUpdateProfile = (profile: PortfolioProfile) => {
    setData((prev) => ({ ...prev, profile }));
  };

  const handleToggleTheme = (theme: 'light' | 'dark') => {
    setData((prev) => ({ ...prev, theme }));
  };

  const handleSaveProject = (project: PortfolioProject) => {
    setData((prev) => {
      const exists = prev.projects.some((p) => p.id === project.id);
      const nextProjects = exists
        ? prev.projects.map((p) => (p.id === project.id ? project : p))
        : [project, ...prev.projects];
      return { ...prev, projects: nextProjects };
    });
  };

  const handleDeleteProject = (projectId: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId),
    }));
    if (selectedProjectId === projectId) {
      setSelectedProjectId(null);
    }
  };

  const handleSubmitInquiry = (inquiry: Omit<InquiryMessage, 'id' | 'submittedAt'>) => {
    const newEntry: InquiryMessage = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setInquiries((prev) => [newEntry, ...prev]);
  };

  const handleDeleteInquiry = (inquiryId: string) => {
    setInquiries((prev) => prev.filter((item) => item.id !== inquiryId));
  };

  const handleResetDefaults = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    setSelectedProjectId(null);
  };

  const openEditor = (tab: 'profile' | 'projects' | 'inbox' = 'profile', projectId?: string) => {
    setSelectedProjectId(null);
    setEditorTab(tab);
    setEditorProjectId(projectId ?? null);
    setEditorOpen(true);
  };

  const { profile } = data;
  const githubLink =
    profile.socials.find((s) => s.label.toLowerCase().includes('github'))?.url ||
    'https://github.com/saumy-chaurasia';

  const featuredProject = data.projects[0] ?? null;
  const secondaryProjects = data.projects.slice(1);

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

              {/* Centered transparent cutout stage with animated speech bubbles floating around Saumy */}
              <div className="relative flex flex-col items-center">
                <div className="relative w-full max-w-[1060px] min-h-[380px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[540px] flex items-end justify-center pt-4">
                  {/* Left Speech Bubble 1: CODER */}
                  <button
                    type="button"
                    onClick={() => scrollToElement('projects')}
                    className="hidden sm:block bubble-float-a absolute left-0 sm:left-1 md:left-3 lg:left-6 xl:left-8 top-[8%] sm:top-[11%] md:top-[13%] z-20 text-left w-[158px] sm:w-[178px] md:w-[214px] lg:w-[238px] xl:w-[254px] bg-white border-2 border-[#141413] rounded-2xl px-3.5 py-3 md:px-5 md:py-4 shadow-[4px_4px_0px_#141413] hover:shadow-[6px_6px_0px_#141413] transition-shadow duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <div className="font-mono text-xs md:text-sm font-bold tracking-[0.06em] text-[#141413]">
                      CODER
                    </div>
                    <p className="mt-1 text-[11px] md:text-xs leading-snug text-[#4E4E47]">
                      Java, Python, React &amp; Node.js — shipping full-stack apps end to end.
                    </p>
                    <span
                      aria-hidden="true"
                      className="absolute -right-[9px] bottom-5 md:bottom-6 w-3.5 h-3.5 md:w-4 md:h-4 bg-white border-r-2 border-b-2 border-[#141413] -rotate-45"
                    />
                  </button>

                  {/* Left Speech Bubble 2: TUTOR */}
                  <button
                    type="button"
                    onClick={() => scrollToElement('experience')}
                    className="hidden sm:block bubble-float-c absolute left-1 sm:left-2 md:left-6 lg:left-12 xl:left-14 bottom-[14%] sm:bottom-[15%] md:bottom-[16%] z-20 text-left w-[154px] sm:w-[172px] md:w-[206px] lg:w-[228px] xl:w-[242px] bg-white border-2 border-[#141413] rounded-2xl px-3.5 py-3 md:px-5 md:py-4 shadow-[4px_4px_0px_#141413] hover:shadow-[6px_6px_0px_#141413] transition-shadow duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <div className="font-mono text-xs md:text-sm font-bold tracking-[0.06em] text-[#141413]">
                      TUTOR
                    </div>
                    <p className="mt-1 text-[11px] md:text-xs leading-snug text-[#4E4E47]">
                      Part-time tutoring to school students alongside engineering studies.
                    </p>
                    <span
                      aria-hidden="true"
                      className="absolute -right-[9px] top-5 md:top-6 w-3.5 h-3.5 md:w-4 md:h-4 bg-white border-r-2 border-t-2 border-[#141413] rotate-45"
                    />
                  </button>

                  {/* Right Speech Bubble 1: BUG HUNTER */}
                  <button
                    type="button"
                    onClick={() => scrollToElement('skills')}
                    className="hidden sm:block bubble-float-b absolute right-0 sm:right-1 md:right-3 lg:right-6 xl:right-8 top-[6%] sm:top-[9%] md:top-[11%] z-20 text-left w-[162px] sm:w-[184px] md:w-[222px] lg:w-[246px] xl:w-[260px] bg-[#141413] text-white border-2 border-[#141413] rounded-2xl px-3.5 py-3 md:px-5 md:py-4 shadow-[4px_4px_0px_#2563EB] hover:shadow-[6px_6px_0px_#2563EB] transition-shadow duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <div className="font-mono text-xs md:text-sm font-bold tracking-[0.06em] text-white">
                      BUG HUNTER
                    </div>
                    <p className="mt-1 text-[11px] md:text-xs leading-snug text-zinc-300">
                      DSA problem solver &amp; Bug Arena ranked achiever cracking edge cases.
                    </p>
                    <span
                      aria-hidden="true"
                      className="absolute -left-[9px] bottom-5 md:bottom-6 w-3.5 h-3.5 md:w-4 md:h-4 bg-[#141413] border-l-2 border-b-2 border-[#141413] rotate-45"
                    />
                  </button>

                  {/* Right Speech Bubble 2: EDITOR */}
                  <button
                    type="button"
                    onClick={() => scrollToElement('experience')}
                    className="hidden sm:block bubble-float-d absolute right-1 sm:right-2 md:right-6 lg:right-12 xl:right-14 bottom-[16%] sm:bottom-[17%] md:bottom-[18%] z-20 text-left w-[154px] sm:w-[172px] md:w-[206px] lg:w-[228px] xl:w-[242px] bg-white border-2 border-[#141413] rounded-2xl px-3.5 py-3 md:px-5 md:py-4 shadow-[4px_4px_0px_#141413] hover:shadow-[6px_6px_0px_#141413] transition-shadow duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <div className="font-mono text-xs md:text-sm font-bold tracking-[0.06em] text-[#141413]">
                      EDITOR
                    </div>
                    <p className="mt-1 text-[11px] md:text-xs leading-snug text-[#4E4E47]">
                      Pro-level video editor &amp; GFG SRMCEM Social Media Head crafting tech reels.
                    </p>
                    <span
                      aria-hidden="true"
                      className="absolute -left-[9px] top-5 md:top-6 w-3.5 h-3.5 md:w-4 md:h-4 bg-white border-l-2 border-t-2 border-[#141413] -rotate-45"
                    />
                  </button>

                  {/* Horizontally Centered Background-Removed Portrait Cutout */}
                  <div className="relative z-10 mx-auto w-[270px] sm:w-[300px] md:w-[350px] lg:w-[390px] xl:w-[410px] flex items-end justify-center select-none pointer-events-none">
                    <SafeImage
                      src="/assets/aistudio/my_photo_cutout.png?v=2"
                      alt={profile.heroImageAlt}
                      fallbackTitle={profile.fullName}
                      className="block w-full h-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(20,20,19,0.22)]"
                    />
                  </div>
                </div>

                {/* Compact animated speech bubbles on narrow phones (< 640px) */}
                <div className="grid grid-cols-2 gap-3 w-full max-w-[440px] mt-4 mb-6 sm:hidden">
                  <button
                    type="button"
                    onClick={() => scrollToElement('projects')}
                    className="bubble-float-a relative text-left bg-white border-2 border-[#141413] rounded-2xl px-3.5 py-3 shadow-[3px_3px_0px_#141413] cursor-pointer"
                  >
                    <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#141413]">
                      CODER
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#4E4E47]">
                      Java, Python, React &amp; Node.js full-stack apps.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToElement('skills')}
                    className="bubble-float-b relative text-left bg-[#141413] text-white border-2 border-[#141413] rounded-2xl px-3.5 py-3 shadow-[3px_3px_0px_#2563EB] cursor-pointer"
                  >
                    <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-white">
                      BUG HUNTER
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-zinc-300">
                      DSA solver &amp; Bug Arena achiever.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToElement('experience')}
                    className="bubble-float-c relative text-left bg-white border-2 border-[#141413] rounded-2xl px-3.5 py-3 shadow-[3px_3px_0px_#141413] cursor-pointer"
                  >
                    <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#141413]">
                      TUTOR
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#4E4E47]">
                      Part-time tutoring to school students alongside engineering studies.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToElement('experience')}
                    className="bubble-float-d relative text-left bg-white border-2 border-[#141413] rounded-2xl px-3.5 py-3 shadow-[3px_3px_0px_#141413] cursor-pointer"
                  >
                    <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#141413]">
                      EDITOR
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#4E4E47]">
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
                  {MARQUEE_ITEMS.map((item) => (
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
                {featuredProject && (
                  <article className="group relative overflow-hidden rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#15171A] dark:to-[#0E1012] border border-zinc-200/90 dark:border-white/[0.09] shadow-[0_8px_30px_-14px_rgba(15,23,42,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_40px_-20px_rgba(0,0,0,0.65)] hover:shadow-[0_24px_48px_-20px_rgba(16,185,129,0.22)] hover:border-emerald-500/40 dark:hover:border-emerald-400/35 transition-all duration-300 hover:-translate-y-0.5 p-3.5 md:p-5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500 via-teal-400 to-transparent opacity-80"
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
                      {featuredProject.videoUrl || featuredProject.id === 'k4kissan' ? (
                        <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-[#18181B] ring-1 ring-black/5 dark:ring-white/10">
                          <ScrollScrubVideo
                            src={
                              featuredProject.id === 'k4kissan'
                                ? '/assets/aistudio/k4kissan_demo_web.mp4?v=2'
                                : featuredProject.videoUrl || ''
                            }
                            poster={
                              featuredProject.id === 'k4kissan'
                                ? '/assets/aistudio/k4kissan_poster.jpg'
                                : featuredProject.imageUrl
                            }
                            ariaLabel={`${featuredProject.title} walkthrough video`}
                          />
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(featuredProject.id)}
                          className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ring-1 ring-black/5 dark:ring-white/10"
                        >
                          <SafeImage
                            src={featuredProject.imageUrl}
                            alt={featuredProject.imageAlt}
                            fallbackTitle={featuredProject.title}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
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
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                              Featured
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{featuredProject.client}</span>
                            <span aria-hidden="true">·</span>
                            <span>{featuredProject.year}</span>
                          </div>

                          <h3 className="font-display italic text-3xl md:text-4xl font-medium tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5]">
                            {featuredProject.title}
                          </h3>

                          <p className="text-sm md:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {featuredProject.summary}
                          </p>

                          <div className="pt-3 space-y-2.5 border-t border-zinc-200/80 dark:border-white/[0.08]">
                            {featuredProject.features.slice(0, 3).map((feat) => (
                              <div
                                key={feat}
                                className="flex items-start gap-2.5 text-xs md:text-[13px] text-zinc-600 dark:text-zinc-300"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"
                                />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProjectId(featuredProject.id)}
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-[#09090B] to-[#27272A] dark:from-emerald-500 dark:to-teal-500 dark:text-[#042419] rounded-xl hover:opacity-90 shadow-sm transition-all cursor-pointer whitespace-nowrap"
                          >
                            Case Study
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>

                          {featuredProject.liveUrl && (
                            <a
                              href={featuredProject.liveUrl}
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
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {secondaryProjects.map((project) => {
                    const isAI = /ai|ml/i.test(project.category);
                    const topAccent = isAI
                      ? 'from-blue-500 via-cyan-400 to-transparent'
                      : 'from-amber-500 via-orange-400 to-transparent';
                    const hoverBorder = isAI
                      ? 'hover:border-blue-500/40 dark:hover:border-cyan-400/35 hover:shadow-[0_22px_42px_-18px_rgba(59,130,246,0.28)]'
                      : 'hover:border-amber-500/40 dark:hover:border-amber-400/35 hover:shadow-[0_22px_42px_-18px_rgba(245,158,11,0.24)]';
                    const badgeStyle = isAI
                      ? 'bg-blue-500/10 text-blue-700 dark:text-cyan-300 border-blue-500/20'
                      : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20';

                    return (
                      <article
                        key={project.id}
                        className={`group relative overflow-hidden flex flex-col rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#151519] dark:to-[#0E0E11] border border-zinc-200/90 dark:border-white/[0.09] shadow-[0_6px_24px_-12px_rgba(15,23,42,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_16px_36px_-18px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-1 p-3.5 ${hoverBorder}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${topAccent} opacity-80`}
                        />

                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(project.id)}
                          className="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-2xl"
                        >
                          <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-[#18181B] ring-1 ring-black/5 dark:ring-white/10">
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
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-black/45 backdrop-blur-md border border-white/20 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>

                          <div className="flex flex-col flex-1 px-2.5 pt-5 pb-2.5">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded-md border font-semibold ${badgeStyle}`}
                              >
                                {project.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{project.projectType}</span>
                              <span aria-hidden="true">·</span>
                              <span>{project.year}</span>
                            </div>

                            <h3 className="mt-3 font-display italic text-2xl font-medium tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                              {project.title}
                            </h3>

                            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                              {project.summary}
                            </p>

                            <div className="mt-auto pt-5 text-xs font-mono text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-white/[0.08] flex items-center justify-between gap-4">
                              <span className="truncate">
                                {project.deliverables.slice(0, 3).join(' · ')}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[#09090B] dark:text-white font-sans font-semibold shrink-0">
                                View details
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </button>
                      </article>
                    );
                  })}
                </div>

                {/* Modernized GitHub Banner Card matching brand-card language */}
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-5 px-6 sm:px-8 py-6 rounded-3xl bg-gradient-to-br from-[#1C2128] via-[#13171D] to-[#0B0E12] border border-white/[0.12] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.55)] hover:border-white/[0.28] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/30"
                  />
                  <FaGithub
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -bottom-8 w-36 h-36 text-white/[0.06] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  />

                  <div className="relative z-10 flex items-center gap-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm shrink-0">
                      <FaGithub className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-display italic text-xl sm:text-2xl font-medium text-white">
                        Explore all repositories on GitHub
                      </div>
                      <div className="text-xs font-mono text-zinc-400 mt-0.5">
                        github.com/saumy-chaurasia — full source, commits &amp; ongoing builds
                      </div>
                    </div>
                  </div>
                  <span className="relative z-10 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#09090B] text-xs font-semibold shrink-0 whitespace-nowrap group-hover:bg-[#3B82F6] group-hover:text-white transition-colors">
                    Open GitHub
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </div>
            </div>
          </section>

          {/* 3. Technical Skills & Education */}
          <section
            id="skills"
            className="scroll-mt-16 py-20 md:py-28 border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-100/50 dark:bg-[#0C0C0F]"
          >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
              <div className="space-y-2 mb-12">
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  Stack & Foundation
                </p>
                <h2 className="font-display italic text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5]">
                  Technical Skills
                </h2>
              </div>

              {/* Horizontal category sections, each with polished individual skill cards */}
              <div className="space-y-12">
                {profile.skills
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

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                          {filteredItems.map((skill, idx) => {
                            const meta = getSkillMeta(skill);
                            const LogoIcon = meta.Icon;
                            return (
                              <div
                                key={skill}
                                className={`group relative overflow-hidden rounded-2xl border shadow-[0_6px_18px_-10px_rgba(0,0,0,0.28)] hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.42)] transition-all duration-200 hover:-translate-y-1 p-5 flex flex-col justify-between gap-6 min-h-[138px] ${meta.cardBg}`}
                              >
                                {/* Subtle glossy diagonal sheen */}
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/35"
                                />

                                {/* Subtle background watermark logo */}
                                <LogoIcon
                                  aria-hidden="true"
                                  className={`pointer-events-none absolute -right-3 -bottom-3 w-24 h-24 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${meta.watermarkClass}`}
                                />

                                <div className="relative z-10 flex items-start justify-between gap-2">
                                  <div
                                    className={`inline-flex items-center justify-center w-11 h-11 rounded-xl border transition-transform duration-200 group-hover:scale-105 ${meta.chipClass}`}
                                  >
                                    <LogoIcon className={`w-6 h-6 ${meta.iconClass}`} />
                                  </div>
                                  <span className={`font-mono text-[10px] tabular-nums pt-0.5 ${meta.numClass}`}>
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                </div>

                                <div className="relative z-10 space-y-0.5">
                                  <div className={`text-[15px] font-semibold tracking-[-0.01em] leading-snug ${meta.titleClass}`}>
                                    {skill}
                                  </div>
                                  <div className={`text-[11px] font-mono ${meta.subClass}`}>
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

              {/* Modernized Education Banner Card */}
              <div className="mt-12 group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#0F172A] border border-white/15 shadow-[0_14px_34px_-16px_rgba(29,78,216,0.45)] p-7 md:p-9 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/35"
                />
                <FaGraduationCap
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -bottom-6 w-40 h-40 text-white/[0.08] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                />
                <div className="relative z-10 md:col-span-3 flex items-center md:flex-col md:items-start gap-4 md:gap-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-sm shrink-0">
                    <FaGraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-mono text-xs font-semibold text-blue-200 uppercase tracking-[0.06em]">
                      Education
                    </span>
                    <div className="font-mono text-sm tabular-nums text-white/90">
                      {profile.education.period}
                    </div>
                  </div>
                </div>
                <div className="relative z-10 md:col-span-9 space-y-2">
                  <h3 className="font-display text-xl md:text-2xl font-medium text-white">
                    {profile.education.institution}
                  </h3>
                  <p className="text-sm md:text-[15px] text-blue-100">
                    {profile.education.degree} · {profile.education.currentYear}
                  </p>
                  <p className="text-xs font-mono text-blue-200/90 pt-1">
                    Coursework: {profile.education.coursework.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Leadership, Beyond Code & Credentials */}
          <section
            id="experience"
            className="scroll-mt-16 py-20 md:py-28 border-t border-zinc-200 dark:border-white/[0.08]"
          >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                <div className="lg:col-span-7 space-y-12">
                  <div>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2">
                      Campus & Community
                    </p>
                    <h2 className="font-display italic text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5] mb-10">
                      Leadership & Roles
                    </h2>

                    <div className="space-y-3.5">
                      {profile.experience.map((item, idx) => {
                        const roleStyles = [
                          {
                            Icon: FaVideo,
                            chip: 'bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/20',
                            accent: 'from-rose-500/60',
                          },
                          {
                            Icon: FaBullhorn,
                            chip: 'bg-blue-500/12 text-blue-600 dark:text-blue-400 border-blue-500/20',
                            accent: 'from-blue-500/60',
                          },
                          {
                            Icon: FaMasksTheater,
                            chip: 'bg-violet-500/12 text-violet-600 dark:text-violet-400 border-violet-500/20',
                            accent: 'from-violet-500/60',
                          },
                          {
                            Icon: FaRocket,
                            chip: 'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/20',
                            accent: 'from-amber-500/60',
                          },
                        ];
                        const st = roleStyles[idx % roleStyles.length];
                        const RoleIcon = st.Icon;

                        return (
                          <div
                            key={item.id}
                            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gradient-to-br dark:from-[#151519] dark:to-[#0F0F12] border border-zinc-200/90 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.2] shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.16)] dark:hover:shadow-[0_16px_32px_-16px_rgba(0,0,0,0.65)] transition-all duration-200 hover:-translate-y-0.5 p-5 sm:p-6 flex items-start gap-4"
                          >
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b ${st.accent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}
                            />
                            <div
                              className={`inline-flex items-center justify-center w-11 h-11 rounded-xl border shrink-0 transition-transform duration-200 group-hover:scale-105 ${st.chip}`}
                            >
                              <RoleIcon className="w-5 h-5" />
                            </div>
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="text-base font-semibold text-[#09090B] dark:text-[#F4F4F5]">
                                  {item.role}
                                </h3>
                                <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                                  {item.period}
                                </span>
                              </div>
                              <div className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                                {item.company}
                              </div>
                              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 pt-0.5">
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {profile.interests.map((interest) => {
                        const isVideo = /video|edit/i.test(interest.title);
                        const InterestIcon = isVideo ? FaFilm : FaChalkboardUser;
                        const cardBg = isVideo
                          ? 'bg-gradient-to-br from-[#7C3AED] to-[#C026D3] border-white/15'
                          : 'bg-gradient-to-br from-[#0284C7] to-[#1D4ED8] border-white/15';

                        return (
                          <div
                            key={interest.title}
                            className={`group relative overflow-hidden rounded-2xl border shadow-[0_10px_28px_-12px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_38px_-14px_rgba(0,0,0,0.48)] transition-all duration-200 hover:-translate-y-1 p-6 flex flex-col justify-between gap-5 min-h-[188px] ${cardBg}`}
                          >
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/35"
                            />
                            <InterestIcon
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-4 -bottom-4 w-28 h-28 text-white/[0.11] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                            />

                            <div className="relative z-10 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 border border-white/25 backdrop-blur-sm">
                              <InterestIcon className="w-5 h-5 text-white" />
                            </div>

                            <div className="relative z-10 space-y-1.5">
                              <div className="font-display text-2xl font-medium text-white">
                                {interest.title}
                              </div>
                              <p className="text-sm leading-relaxed text-white/85">
                                {interest.detail}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 lg:pt-16">
                  <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-gradient-to-b dark:from-[#15151A] dark:to-[#0E0E12] border border-zinc-200/90 dark:border-white/[0.09] shadow-[0_10px_32px_-16px_rgba(15,23,42,0.14)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_44px_-20px_rgba(0,0,0,0.65)] p-6 md:p-8 space-y-6">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-400 via-orange-500 to-transparent"
                    />
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-mono text-amber-600 dark:text-amber-400 font-semibold">
                          Recognition
                        </p>
                        <h3 className="font-display italic text-2xl md:text-3xl font-medium text-[#09090B] dark:text-[#F4F4F5] mt-1">
                          Achievements &amp; Certifications
                        </h3>
                      </div>
                      <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-amber-500/12 border border-amber-500/25 text-amber-600 dark:text-amber-400 shrink-0">
                        <FaTrophy className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      {profile.achievements.map((ach, index) => (
                        <div
                          key={ach.id}
                          className="group rounded-2xl bg-zinc-50/90 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06] hover:border-amber-500/35 dark:hover:border-amber-400/30 hover:bg-white dark:hover:bg-white/[0.05] transition-all duration-150 p-4 space-y-1.5"
                        >
                          <div className="flex items-start gap-3">
                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-zinc-200/70 dark:bg-white/[0.07] font-mono text-[11px] font-semibold tabular-nums text-zinc-700 dark:text-zinc-300 group-hover:bg-amber-500/15 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors shrink-0 mt-0.5">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex items-baseline justify-between gap-2">
                                <h4 className="text-sm font-semibold text-[#09090B] dark:text-[#F4F4F5]">
                                  {ach.title}
                                </h4>
                                <span className="font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                                  {ach.date}
                                </span>
                              </div>
                              <div className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                                {ach.organization}
                              </div>
                              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                {ach.detail}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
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
    </div>
  );
}
