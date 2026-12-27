import { useState, useEffect, useMemo } from 'react';
import {
  DEFAULT_PORTFOLIO_DATA,
  INQUIRIES_STORAGE_KEY,
  PORTFOLIO_STORAGE_KEY,
} from '../data/defaultPortfolio';
import {
  InquiryMessage,
  PortfolioData,
  PortfolioProfile,
  PortfolioProject,
} from '../types/portfolio';

function sanitizeYearCopy(text: string): string {
  return text
    .replace(/\b(second|2nd)[\s-]+year\b\s*/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function loadPortfolioData(): PortfolioData {
  try {
    const raw = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as PortfolioData;
    if (!parsed?.profile?.skills || !Array.isArray(parsed?.projects)) return DEFAULT_PORTFOLIO_DATA;

    const savedInterests = Array.isArray(parsed.profile.interests) ? parsed.profile.interests : [];
    const normalizedSavedInterests = savedInterests.map((item) => ({
      ...item,
      detail: item.detail.replace(/long-term\s+private/gi, 'Part-Time'),
    }));
    const savedTitles = new Set(normalizedSavedInterests.map((item) => item.title.trim().toLowerCase()));
    const mergedInterests = [
      ...normalizedSavedInterests,
      ...DEFAULT_PORTFOLIO_DATA.profile.interests.filter(
        (item) => !savedTitles.has(item.title.trim().toLowerCase())
      ),
    ];

    const savedExperience = Array.isArray(parsed.profile.experience)
      ? parsed.profile.experience.map((item) => ({
          ...item,
          role: item.role.replace(/\bDirector\s+Head\b/gi, 'Director'),
        }))
      : DEFAULT_PORTFOLIO_DATA.profile.experience;

    return {
      ...parsed,
      profile: {
        ...parsed.profile,
        heroLead: sanitizeYearCopy(parsed.profile.heroLead || ''),
        aboutBio: sanitizeYearCopy(parsed.profile.aboutBio || ''),
        education: {
          ...parsed.profile.education,
          currentYear: '',
        },
        experience: savedExperience,
        interests: mergedInterests,
      },
    };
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

export function usePortfolioState() {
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

  return {
    data,
    inquiries,
    selectedProject,
    modalIdx,
    selectedProjectId,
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
  };
}
