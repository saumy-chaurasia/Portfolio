import type { ComponentType } from 'react';
import {
  FaBrain,
  FaCss3Alt,
  FaDatabase,
  FaEye,
  FaGlobe,
  FaJava,
  FaLanguage,
  FaRobot,
  FaTruckFast,
  FaWhatsapp,
} from 'react-icons/fa6';
import {
  SiBootstrap,
  SiFlask,
  SiHtml5,
  SiMongodb,
  SiMysql,
  SiOpencv,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import {
  ExpressSkillIcon,
  JavaScriptSkillIcon,
  NodeJsSkillIcon,
  PythonSkillIcon,
} from '../components/SkillBrandIcons';

export interface SkillVisualMeta {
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

export const SKILL_META: Record<string, SkillVisualMeta> = {
  Java: {
    Icon: FaJava,
    role: 'OOP & DSA',
    cardBg: 'bg-gradient-to-br from-[#F07818] to-[#C83E1B] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  Python: {
    Icon: PythonSkillIcon,
    role: 'Backend & AI',
    cardBg: 'bg-gradient-to-br from-[#3776AB] to-[#244E74] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
    iconClass: 'text-[#FFD43B]',
  },
  'JavaScript (ES6+)': {
    Icon: JavaScriptSkillIcon,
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
    Icon: FaCss3Alt,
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
    Icon: NodeJsSkillIcon,
    role: 'JS Runtime',
    cardBg: 'bg-gradient-to-br from-[#3C873A] to-[#235722] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'Express.js': {
    Icon: ExpressSkillIcon,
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
  'Web Platform': {
    Icon: FaGlobe,
    role: 'Full-Stack Web',
    cardBg: 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'AI Integration': {
    Icon: FaBrain,
    role: 'Smart Matching',
    cardBg: 'bg-gradient-to-br from-[#7C3AED] to-[#4C1D95] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'Logistics Matching': {
    Icon: FaTruckFast,
    role: 'Route Optimization',
    cardBg: 'bg-gradient-to-br from-[#059669] to-[#065F46] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'Tesseract OCR': {
    Icon: FaEye,
    role: 'Text Extraction',
    cardBg: 'bg-gradient-to-br from-[#0284C7] to-[#075985] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'Gemini & Grok AI': {
    Icon: FaRobot,
    role: 'AI Synthesis',
    cardBg: 'bg-gradient-to-br from-[#6366F1] to-[#3730A3] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'Bilingual UI': {
    Icon: FaLanguage,
    role: 'English & Hindi',
    cardBg: 'bg-gradient-to-br from-[#EA580C] to-[#9A3412] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  },
  'WhatsApp Reorder': {
    Icon: FaWhatsapp,
    role: 'One-Tap Supply',
    cardBg: 'bg-gradient-to-br from-[#25D366] to-[#128C7E] border-white/20',
    ...DARK_LIGHT_DEFAULTS,
  },
};

export function getSkillMeta(skill: string): SkillVisualMeta {
  if (SKILL_META[skill]) return SKILL_META[skill];
  const s = skill.trim().toLowerCase();
  if (s === 'java') return SKILL_META.Java;
  if (s.includes('python')) return SKILL_META.Python;
  if (s.includes('javascript') || s === 'js') return SKILL_META['JavaScript (ES6+)'];
  if (s.includes('typescript') || s === 'ts') return SKILL_META.TypeScript;
  if (s.includes('html')) return SKILL_META.HTML5;
  if (s.includes('tailwind')) return SKILL_META['Tailwind CSS'];
  if (s.includes('css')) return SKILL_META.CSS3;
  if (s.includes('react')) return SKILL_META['React.js'];
  if (s.includes('node')) return SKILL_META['Node.js'];
  if (s.includes('express')) return SKILL_META['Express.js'];
  if (s.includes('flask')) return SKILL_META.Flask;
  if (s.includes('bootstrap')) return SKILL_META.Bootstrap;
  if (s.includes('mongo')) return SKILL_META.MongoDB;
  if (s.includes('mysql') || s === 'sql') return SKILL_META.MySQL;
  if (s.includes('indexeddb')) return SKILL_META.IndexedDB;
  if (s.includes('opencv')) return SKILL_META.OpenCV;
  if (s.includes('web')) return SKILL_META['Web Platform'];
  if (s.includes('logistics')) return SKILL_META['Logistics Matching'];
  if (s.includes('tesseract') || s.includes('ocr')) return SKILL_META['Tesseract OCR'];
  if (s.includes('gemini') || s.includes('grok')) return SKILL_META['Gemini & Grok AI'];
  if (s.includes('ai')) return SKILL_META['AI Integration'];
  if (s.includes('bilingual') || s.includes('hindi')) return SKILL_META['Bilingual UI'];
  if (s.includes('whatsapp')) return SKILL_META['WhatsApp Reorder'];
  return {
    Icon: FaDatabase,
    role: 'Core Tech',
    cardBg: 'bg-gradient-to-br from-[#27272A] to-[#111113] border-white/15',
    ...DARK_LIGHT_DEFAULTS,
  };
}
