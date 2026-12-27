import { DEFAULT_PORTFOLIO_DATA } from './defaultPortfolio.ts';
import {
  getCoreSkillsList,
  SAUMY_COMPLETE_PROFILE_FACTS,
  SAUMY_SOCIAL_REDIRECTS,
} from './portfolioFacts.ts';

export { SAUMY_COMPLETE_PROFILE_FACTS, SAUMY_SOCIAL_REDIRECTS };

export interface OfflineQaResult {
  reply: string;
  outOfScope: boolean;
}

const PORTFOLIO_PROFILE = DEFAULT_PORTFOLIO_DATA.profile;
const PORTFOLIO_PROJECTS = DEFAULT_PORTFOLIO_DATA.projects;
const CORE_SKILL_COUNT = getCoreSkillsList(DEFAULT_PORTFOLIO_DATA).length;

function getProjectById(id: string) {
  return PORTFOLIO_PROJECTS.find((p) => p.id === id);
}

/**
 * Computes Damerau-Levenshtein distance so transpositions ("porject" -> "project"),
 * missing letters ("skils" -> "skills"), and typos match naturally.
 */
function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function tokenize(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9.+]+/g, ' ')
    .trim();
  if (!cleaned) return [];
  return cleaned
    .split(/\s+/)
    .map((tok) => tok.replace(/(.)\1{2,}/g, '$1$1'));
}

function fuzzyHasWord(tokens: string[], normalizedWhole: string, keywords: string[]): number {
  let bestScore = 0;

  for (const kw of keywords) {
    if (kw.includes(' ')) {
      if (normalizedWhole.includes(kw)) {
        bestScore = Math.max(bestScore, 12);
        continue;
      }
    }

    for (const tok of tokens) {
      if (tok === kw) {
        bestScore = Math.max(bestScore, 10);
        break;
      }
      if (kw.length >= 4 && tok.includes(kw)) {
        bestScore = Math.max(bestScore, 8);
      }
      const maxAllowedDist = kw.length >= 7 ? 2 : kw.length >= 4 ? 1 : 0;
      if (maxAllowedDist > 0 && Math.abs(tok.length - kw.length) <= maxAllowedDist) {
        const dist = editDistance(tok, kw);
        if (dist <= maxAllowedDist) {
          bestScore = Math.max(bestScore, dist === 1 ? 7 : 5);
        }
      }
    }
  }

  return bestScore;
}

interface TopicDefinition {
  id: string;
  keywords: string[];
  minScore?: number;
  answer: (tokens: string[], normalizedWhole: string) => string;
  outOfScope?: boolean;
}

const TOPICS: TopicDefinition[] = [
  {
    id: 'capabilities',
    keywords: [
      'capability',
      'capabilities',
      'feature',
      'features',
      'what can you do',
      'what do you do',
      'how can you help',
      'how do you work',
      'your role',
      'saumy.ai',
      'chatbot',
      'assistant',
      'about you',
      'who are you',
      'what are you',
      'what you know',
      'questions can i ask',
      'help me',
    ],
    answer: () =>
      "I'm **Saumy.Ai**, Saumy Chaurasia's personal portfolio assistant! Here is what I can help you with:\n• **Projects & Case Studies:** Details, tech stacks & GitHub links for **K4kissan**, **MediLens AI**, and **Dukan-Dost**\n• **Technical Skills:** All 16 core languages, frameworks, databases & AI tools Saumy uses\n• **Education & Roles:** SRMCEM B.Tech CSE details, GeeksforGeeks, Nexus Community, Dracula Club & eDC IIT Delhi\n• **Achievements & Beyond Code:** SIH 2026, Google Cloud Badges, pro **video editing**, and **tutoring**\n• **Smart Understanding:** I understand natural questions even with **spelling mistakes**, and if anything is outside Saumy's portfolio, I'll share his **LinkedIn & Instagram** links right away!",
  },
  {
    id: 'k4kissan',
    keywords: [
      'k4kissan',
      'k4kisan',
      'kissan',
      'kisan',
      'farmer',
      'farmers',
      'fpo',
      'mandi',
      'agriculture',
      'agri',
      'logistics',
      'bulk buyer',
    ],
    answer: () => {
      const k4 = getProjectById('k4kissan');
      return `**${k4?.title || 'K4kissan'}** (${k4?.projectType || 'Team Project'} for **${k4?.client || 'Smart India Hackathon 2026'}**) is ${k4?.summary ? k4.summary.charAt(0).toLowerCase() + k4.summary.slice(1) : 'a direct farmer-to-buyer B2B marketplace.'}\n• **What it solves:** ${k4?.challenge || 'Fair price discovery, direct FPO-to-buyer connections, and logistics matching.'}\n• **Stack:** ${k4?.deliverables.join(', ') || 'JavaScript, Web Platform, AI Integration'}.\n• **GitHub:** ${k4?.liveUrl || 'https://github.com/saumy-chaurasia/K4kissan'}`;
    },
  },
  {
    id: 'medilens',
    keywords: [
      'medilens',
      'medlens',
      'medscan',
      'prescription',
      'prescriptions',
      'medicine',
      'medication',
      'medical',
      'healthcare',
      'tesseract',
      'ocr',
      'grok',
      'gemini',
    ],
    answer: () => {
      const med = getProjectById('medilens-ai');
      return `**${med?.title || 'MediLens AI'}** (${med?.projectType || 'Individual Project'}, Oct 2026) is ${med?.summary ? med.summary.charAt(0).toLowerCase() + med.summary.slice(1) : 'an AI healthcare assistant.'}\n• **How it works:** ${med?.description || ''}\n• **GitHub:** ${med?.liveUrl || 'https://github.com/saumy-chaurasia/MedScan-Ai'}`;
    },
  },
  {
    id: 'dukandost',
    keywords: [
      'dukandost',
      'dukan dost',
      'dukan',
      'shopkeeper',
      'shopkeepers',
      'kirana',
      'retail',
      'inventory',
      'indexeddb',
      'bilingual',
      'whatsapp',
      'hindi',
      'offline',
    ],
    answer: () => {
      const dd = getProjectById('dukan-dost');
      return `**${dd?.title || 'Dukan-Dost'}** is ${dd?.summary ? dd.summary.charAt(0).toLowerCase() + dd.summary.slice(1) : 'an offline-first inventory web app.'}\n• **Key features:** ${dd?.features.join('; ') || 'IndexedDB offline storage, Hindi/English toggle & WhatsApp reorder'}.\n• **Stack:** ${dd?.deliverables.join(', ') || 'TypeScript, IndexedDB, Bilingual UI'}.\n• **GitHub:** ${dd?.liveUrl || 'https://github.com/saumy-chaurasia/Dukan-Dost'}`;
    },
  },
  {
    id: 'projects',
    keywords: [
      'project',
      'projects',
      'portfolio',
      'built',
      'build',
      'builds',
      'work',
      'works',
      'apps',
      'application',
      'applications',
      'case study',
      'repo',
      'repositories',
    ],
    answer: () =>
      `Saumy has built ${PORTFOLIO_PROJECTS.length} featured projects:\n${PORTFOLIO_PROJECTS.map((p) => `• **${p.title}** (${p.client}) — ${p.summary}`).join('\n')}`,
  },
  {
    id: 'skills',
    keywords: [
      'skill',
      'skills',
      'tech',
      'technical',
      'stack',
      'language',
      'languages',
      'framework',
      'frameworks',
      'database',
      'databases',
      'java',
      'python',
      'javascript',
      'typescript',
      'html',
      'html5',
      'css',
      'css3',
      'react',
      'reactjs',
      'node',
      'nodejs',
      'express',
      'expressjs',
      'flask',
      'tailwind',
      'tailwindcss',
      'bootstrap',
      'mongodb',
      'mysql',
      'opencv',
      'dsa',
      'coding',
      'programming',
      'frontend',
      'backend',
      'fullstack',
      'full stack',
      'ui ux',
    ],
    answer: (tokens, whole) => {
      if (fuzzyHasWord(tokens, whole, ['java']) >= 10 && !whole.includes('script')) {
        return "**Java** is one of Saumy's primary programming languages — he uses it heavily for **OOP & Data Structures & Algorithms (DSA)**, including his #geekstreak 21 Days POTD Challenge.";
      }
      if (fuzzyHasWord(tokens, whole, ['python', 'flask', 'opencv']) >= 7) {
        return 'Saumy uses **Python**, **Flask**, and **OpenCV** for backend services and applied AI — notably powering **MediLens AI** alongside MySQL, Tesseract OCR, and Gemini & Grok AI.';
      }
      if (fuzzyHasWord(tokens, whole, ['react', 'node', 'express', 'tailwind', 'mongodb', 'typescript']) >= 7) {
        return 'On the modern web stack, Saumy builds with **TypeScript, JavaScript (ES6+), React.js, Node.js, Express.js, Tailwind CSS, Bootstrap**, and databases like **MongoDB, MySQL & IndexedDB**.';
      }
      return `Saumy's **${CORE_SKILL_COUNT} core technical skills** span:\n${PORTFOLIO_PROFILE.skills.map((g) => `• **${g.title}:** ${g.items.join(', ')}`).join('\n')}`;
    },
  },
  {
    id: 'education',
    keywords: [
      'college',
      'education',
      'degree',
      'university',
      'institute',
      'school',
      'srmcem',
      'ramswaroop',
      'study',
      'studying',
      'studies',
      'btech',
      'cse',
      'computer science',
      'engineering',
      'branch',
      'batch',
      'graduate',
      'graduation',
      'campus',
    ],
    answer: () =>
      `Saumy is pursuing his **${PORTFOLIO_PROFILE.education.degree}** at **${PORTFOLIO_PROFILE.education.institution}** in ${PORTFOLIO_PROFILE.location} (**${PORTFOLIO_PROFILE.education.period}**). Official site: ${SAUMY_SOCIAL_REDIRECTS.college}`,
  },
  {
    id: 'video_tutor',
    keywords: [
      'video',
      'edit',
      'editing',
      'editor',
      'reel',
      'reels',
      'highlight',
      'highlights',
      'tutor',
      'tutoring',
      'teach',
      'teaching',
      'public speaker',
      'speaker',
      'speaking',
      'anchoring',
      'anchor',
      'stage',
      'artist',
      'art',
      'sketch',
      'sketching',
      'painting',
      'craft',
      'crafting',
      'youtube',
      'beyond code',
      'hobby',
      'hobbies',
      'interest',
      'interests',
      'creative',
    ],
    answer: (tokens, whole) => {
      const videoHit = fuzzyHasWord(tokens, whole, ['video', 'edit', 'editing', 'editor', 'reel', 'reels', 'highlight']);
      const tutorHit = fuzzyHasWord(tokens, whole, ['tutor', 'tutoring', 'teach', 'teaching']);
      const speakerHit = fuzzyHasWord(tokens, whole, ['public speaker', 'speaker', 'speaking', 'anchoring', 'anchor', 'stage']);
      const artistHit = fuzzyHasWord(tokens, whole, ['artist', 'art', 'sketch', 'sketching', 'painting', 'craft', 'crafting', 'youtube']);

      if (speakerHit >= 7 && artistHit === 0 && videoHit === 0 && tutorHit === 0) {
        return `As a **Public Speaker**, Saumy loves connecting with people—he sharpened his stage presence through the **Dracula dramatic club** and anchoring college tech events like **Bug Arena**. Check out his speaking highlight: ${SAUMY_SOCIAL_REDIRECTS.publicSpeaking}`;
      }
      if (artistHit >= 7 && speakerHit === 0 && videoHit === 0 && tutorHit === 0) {
        return `Saumy is also an **Artist**—he creates and sells original artwork across **sketching, painting, crafting, and visual art**, and shares content around his process on **YouTube** (${SAUMY_SOCIAL_REDIRECTS.youtube}) and **Instagram** (${SAUMY_SOCIAL_REDIRECTS.instagram}).`;
      }
      if (videoHit >= 7 && tutorHit === 0 && speakerHit === 0 && artistHit === 0) {
        return `Saumy does **pro-level video editing** — it earned him the **Social Media Head** role at GeeksforGeeks SRMCEM, and he also does paid reel editing for tech educators. Watch his editing highlights here: ${SAUMY_SOCIAL_REDIRECTS.highlights}`;
      }
      if (tutorHit >= 7 && videoHit === 0 && speakerHit === 0 && artistHit === 0) {
        return 'Alongside his B.Tech CSE studies, Saumy does **Part-Time tutoring** for school students, keeping fundamentals sharp and practicing clear communication.';
      }
      return `Beyond software development, Saumy expresses himself across:\n${PORTFOLIO_PROFILE.interests.map((item) => `• **${item.title}:** ${item.detail}`).join('\n')}`;
    },
  },
  {
    id: 'leadership',
    keywords: [
      'experience',
      'leadership',
      'role',
      'roles',
      'club',
      'clubs',
      'geeksforgeeks',
      'gfg',
      'nexus',
      'dracula',
      'dramatic',
      'edc',
      'iit',
      'delhi',
      'ambassador',
      'bug arena',
      'srijan',
      'codathon',
      'social media head',
      'director',
    ],
    answer: () =>
      `Saumy holds active **leadership & campus roles**:\n${PORTFOLIO_PROFILE.experience.map((item) => `• **${item.role}** — ${item.company} (${item.summary})`).join('\n')}`,
  },
  {
    id: 'achievements',
    keywords: [
      'achievement',
      'achievements',
      'certification',
      'certifications',
      'certificate',
      'certificates',
      'award',
      'awards',
      'badge',
      'badges',
      'sih',
      'smart india',
      'hackathon',
      'google cloud',
      'outskill',
      'mastermind',
      'generative ai',
      'geekstreak',
      'potd',
      'npci',
      'recognition',
    ],
    answer: () =>
      `Saumy's **achievements & certifications**:\n${PORTFOLIO_PROFILE.achievements.map((ach) => `• **${ach.title}** — ${ach.organization}: ${ach.detail}`).join('\n')}`,
  },
  {
    id: 'about',
    keywords: [
      'saumy',
      'chaurasia',
      'bio',
      'background',
      'profile',
      'summary',
      'introduce',
      'about him',
      'who is',
      'tell me about',
      'designer',
      'developer',
    ],
    answer: () =>
      `**${PORTFOLIO_PROFILE.fullName}** is a Full-Stack **${PORTFOLIO_PROFILE.roleLine}**, B.Tech CSE student at **SRMCEM** (${PORTFOLIO_PROFILE.location}, ${PORTFOLIO_PROFILE.education.period}), pro **Video Editor**, and **Tutor**.\n${PORTFOLIO_PROFILE.aboutBio}`,
  },
  {
    id: 'contact',
    keywords: [
      'contact',
      'email',
      'mail',
      'gmail',
      'phone',
      'call',
      'number',
      'mobile',
      'reach',
      'hire',
      'intern',
      'internship',
      'freelance',
      'collaborate',
      'collaboration',
      'location',
      'city',
      'lucknow',
      'uttar pradesh',
      'address',
      'github',
      'linkedin',
      'instagram',
      'insta',
      'social',
      'socials',
    ],
    answer: () =>
      `You can reach **${PORTFOLIO_PROFILE.fullName}** in **${PORTFOLIO_PROFILE.location}** (${PORTFOLIO_PROFILE.availabilityNote}):\n• **Email:** ${PORTFOLIO_PROFILE.email}\n• **Phone:** ${PORTFOLIO_PROFILE.phone}\n• **GitHub:** ${SAUMY_SOCIAL_REDIRECTS.github}\nYou can also message him directly on **LinkedIn** or **Instagram** below!`,
    outOfScope: true,
  },
];

export function answerSaumyOffline(rawQuery: string): OfflineQaResult {
  const trimmed = rawQuery.trim();
  const normalizedWhole = trimmed
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9.+]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normalizedWhole) {
    return {
      reply:
        "Hi! I'm **Saumy.Ai**. Ask me anything about Saumy Chaurasia — his projects, technical skills, education at SRMCEM, video editing, tutoring, or how to contact him.",
      outOfScope: false,
    };
  }

  const tokens = tokenize(trimmed);

  // Pure greetings
  if (
    tokens.length <= 3 &&
    fuzzyHasWord(tokens, normalizedWhole, [
      'hi',
      'hello',
      'hey',
      'hii',
      'helo',
      'namaste',
      'hola',
      'yo',
      'morning',
      'afternoon',
      'evening',
    ]) >= 7
  ) {
    return {
      reply:
        "Hey there! I'm **Saumy.Ai**, Saumy Chaurasia's portfolio assistant. Ask me anything about his projects (**K4kissan**, **MediLens AI**, **Dukan-Dost**), **16 technical skills**, **SRMCEM** education, leadership roles, **video editing**, or **tutoring**!",
      outOfScope: false,
    };
  }

  // Score every portfolio topic using exact + fuzzy Damerau-Levenshtein matching
  const scored = TOPICS.map((topic) => {
    let totalScore = 0;
    let matchedHits = 0;

    for (const kw of topic.keywords) {
      const s = fuzzyHasWord(tokens, normalizedWhole, [kw]);
      if (s > 0) {
        totalScore += s;
        matchedHits++;
      }
    }

    const finalScore = totalScore + Math.min(matchedHits, 3) * 2;
    return { topic, score: finalScore, matchedHits };
  })
    .filter((entry) => entry.score >= (entry.topic.minScore ?? 7))
    .sort((a, b) => b.score - a.score);

  const concreteMatches = scored.filter((entry) => entry.topic.id !== 'about');
  const effectiveMatches = concreteMatches.length > 0 ? concreteMatches : scored;

  if (effectiveMatches.length === 0) {
    return {
      reply:
        "I'm **Saumy.Ai** in **Offline Mode**. Without an active internet connection, I answer strictly using information available on this portfolio — including Saumy's projects (**K4kissan**, **MediLens AI**, **Dukan-Dost**), 16 technical skills, SRMCEM B.Tech CSE education, leadership, video editing, tutoring, and contact details.\n\nConnect to the internet for live AI web research, or ask Saumy directly on LinkedIn or Instagram below!",
      outOfScope: true,
    };
  }

  const top = effectiveMatches[0];
  const second = effectiveMatches[1];

  // If user clearly combined two distinct concrete topics (e.g. "skills and projects"), combine concisely
  if (
    second &&
    second.topic.id !== top.topic.id &&
    second.score >= 10 &&
    !(top.topic.id === 'k4kissan' && second.topic.id === 'projects') &&
    !(top.topic.id === 'medilens' && second.topic.id === 'projects') &&
    !(top.topic.id === 'dukandost' && second.topic.id === 'projects')
  ) {
    return {
      reply: `${top.topic.answer(tokens, normalizedWhole)}\n\n${second.topic.answer(tokens, normalizedWhole)}`,
      outOfScope: Boolean(top.topic.outOfScope || second.topic.outOfScope),
    };
  }

  return {
    reply: top.topic.answer(tokens, normalizedWhole),
    outOfScope: Boolean(top.topic.outOfScope),
  };
}
