export type ProjectCategory = 'Full-Stack' | 'AI / ML' | 'Web';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  year: string;
  category: ProjectCategory;
  projectType: string;
  summary: string;
  description: string;
  challenge: string;
  outcome: string;
  role: string;
  deliverables: string[];
  features: string[];
  imageUrl?: string;
  videoUrl?: string;
  imageAlt: string;
  visualType: 'image' | 'specimen';
  featured?: boolean;
  liveUrl?: string;
  metrics: ProjectMetric[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  description: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  detail: string;
  url?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  currentYear: string;
  coursework: string[];
}

export interface InterestItem {
  title: string;
  detail: string;
}

export interface ProofStat {
  value: string;
  label: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface InquiryMessage {
  id: string;
  name: string;
  email: string;
  scope: string;
  message: string;
  submittedAt: string;
}

export interface PortfolioProfile {
  wordmark: string;
  fullName: string;
  roleLine: string;
  location: string;
  phone: string;
  heroHeadline: string;
  heroAccent: string;
  heroLead: string;
  heroImageUrl: string;
  heroImageAlt: string;
  heroCaption: string;
  email: string;
  availabilityNote: string;
  aboutHeading: string;
  aboutBio: string;
  education: EducationItem;
  stats: ProofStat[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  interests: InterestItem[];
  socials: SocialLink[];
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
  theme: 'light' | 'dark';
}
