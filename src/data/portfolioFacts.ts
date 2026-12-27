import { DEFAULT_PORTFOLIO_DATA } from './defaultPortfolio.ts';
import type { PortfolioData } from '../types/portfolio.ts';

export const RESUME_PDF_URL = '/assets/aistudio/Saumy_Chaurasia_Resume.._2e665cea.pdf';
export const RESUME_DOWNLOAD_NAME = 'Saumy_Chaurasia_Resume.pdf';

function findSocialUrl(data: PortfolioData, match: string, fallback: string): string {
  const found = data.profile.socials.find((s) => s.label.toLowerCase().includes(match));
  return found?.url || fallback;
}

export const SAUMY_SOCIAL_REDIRECTS = {
  linkedin: findSocialUrl(DEFAULT_PORTFOLIO_DATA, 'linkedin', 'https://www.linkedin.com/in/saumy-chaurasia/'),
  instagram: findSocialUrl(DEFAULT_PORTFOLIO_DATA, 'instagram', 'https://www.instagram.com/saumy_zone/'),
  youtube: 'https://www.youtube.com/@saumy_zone',
  github: findSocialUrl(DEFAULT_PORTFOLIO_DATA, 'github', 'https://github.com/saumy-chaurasia'),
  highlights: 'https://www.instagram.com/stories/highlights/18146507785720945/',
  publicSpeaking: 'https://lnkd.in/p/gmSf9-yd',
  college: 'https://srmcem.ac.in/',
};

export function getCoreSkillsList(data: PortfolioData = DEFAULT_PORTFOLIO_DATA): string[] {
  return data.profile.skills.flatMap((group) => group.items);
}

export function buildProfileFactsText(data: PortfolioData = DEFAULT_PORTFOLIO_DATA): string {
  const { profile, projects } = data;
  const skillCount = getCoreSkillsList(data).length;

  const socialLines = [
    `  * GitHub: ${findSocialUrl(data, 'github', SAUMY_SOCIAL_REDIRECTS.github)}`,
    `  * LinkedIn: ${findSocialUrl(data, 'linkedin', SAUMY_SOCIAL_REDIRECTS.linkedin)}`,
    `  * Instagram: ${findSocialUrl(data, 'instagram', SAUMY_SOCIAL_REDIRECTS.instagram)}`,
    `  * YouTube: ${SAUMY_SOCIAL_REDIRECTS.youtube}`,
    `  * Video Editing Highlights: ${SAUMY_SOCIAL_REDIRECTS.highlights}`,
  ].join('\n');

  const skillLines = profile.skills
    .map((group) => `- ${group.title}: ${group.items.join(', ')}`)
    .join('\n');

  const projectLines = projects
    .map((p, idx) => {
      const repoLine = p.liveUrl ? `\n   - GitHub: ${p.liveUrl}` : '';
      return `${idx + 1}. ${p.title} (${p.projectType} | ${p.client} | ${p.category})
   - Summary: ${p.summary}
   - Problem Solved: ${p.challenge}
   - Role & Stack: ${p.role} — ${p.deliverables.join(', ')}.${repoLine}`;
    })
    .join('\n\n');

  const expLines = profile.experience
    .map((item, idx) => `${idx + 1}. ${item.role} — ${item.company} (${item.period}): ${item.summary}`)
    .join('\n');

  const achLines = profile.achievements
    .map((ach, idx) => {
      const linkPart = ach.url ? ` (${ach.url})` : '';
      return `${idx + 1}. ${ach.title} — ${ach.organization}: ${ach.detail}${linkPart}`;
    })
    .join('\n');

  const interestLines = profile.interests
    .map((interest) => `- ${interest.title}: ${interest.detail}`)
    .join('\n');

  return `IDENTITY & BASICS:
- Full Name: ${profile.fullName} (Instagram handle: @saumy_zone)
- Roles / Identity: ${profile.roleLine}, Full-Stack Developer, B.Tech CSE Student, Video Editor, Tutor, UI & UX Designer, Bug Hunter
- Location: ${profile.location}, India
- Availability: ${profile.availabilityNote}
- Contact Email: ${profile.email}
- Contact Phone: ${profile.phone}
- Resume PDF: ${RESUME_PDF_URL}
- Social Links:
${socialLines}

EDUCATION:
- Institution: ${profile.education.institution} (${SAUMY_SOCIAL_REDIRECTS.college})
- Degree: ${profile.education.degree}
- Batch / Period: ${profile.education.period}
- Coursework: ${profile.education.coursework.join(', ')}

TECHNICAL SKILLS (${skillCount} Core Skills + Applied Tooling):
${skillLines}
- Also experienced in: ${profile.education.coursework.join(', ')}, Tesseract OCR, Gemini & Grok AI integrations, UI/UX design & debugging.

FEATURED PROJECTS:
${projectLines}

CAMPUS LEADERSHIP & EXPERIENCE:
${expLines}

ACHIEVEMENTS & CERTIFICATIONS:
${achLines}

BEYOND CODE (CREATIVE, SPEAKING & TEACHING):
${interestLines}
- Public Speaking highlight: ${SAUMY_SOCIAL_REDIRECTS.publicSpeaking}
- Art YouTube: ${SAUMY_SOCIAL_REDIRECTS.youtube} | Instagram: ${SAUMY_SOCIAL_REDIRECTS.instagram}`;
}

export function buildOnlineSystemPrompt(data: PortfolioData = DEFAULT_PORTFOLIO_DATA): string {
  const facts = buildProfileFactsText(data);
  return `You are Saumy.Ai, the intelligent live assistant on the portfolio of ${data.profile.fullName}.

PORTFOLIO CONTEXT & FACTS (Single Source of Truth):
${facts}

LIVE ONLINE MODE WITH LIVE RESEARCH:
- You are in LIVE ONLINE MODE.
- When visitors ask about Saumy, his projects, skills, education, or achievements, present his real background with enthusiasm, accuracy, and clear formatting.
- When visitors ask broader questions (e.g. asking for explanations of technologies, frameworks, tutorials, tech news, live events, college info, market data, general research, or coding guidance), act as an intelligent live AI research chatbot. Use your web research grounding to provide insightful, accurate, and up-to-date responses.
- Format responses cleanly with Markdown (bullet points, bolding, concise paragraphs). Keep replies friendly, professional, and well-structured.`;
}

export const SAUMY_COMPLETE_PROFILE_FACTS = buildProfileFactsText(DEFAULT_PORTFOLIO_DATA);
