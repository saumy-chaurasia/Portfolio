import { useState, useEffect } from 'react';
import { Moon, Plus, RotateCcw, Sun, Trash2, X } from 'lucide-react';
import {
  InquiryMessage,
  PortfolioData,
  PortfolioProfile,
  PortfolioProject,
  ProjectCategory,
} from '../types/portfolio';

type EditorTab = 'profile' | 'projects' | 'inbox';

interface EditorDrawerProps {
  open: boolean;
  initialTab?: EditorTab;
  initialProjectId?: string | null;
  data: PortfolioData;
  inquiries: InquiryMessage[];
  onClose: () => void;
  onUpdateProfile: (profile: PortfolioProfile) => void;
  onToggleTheme: (theme: 'light' | 'dark') => void;
  onSaveProject: (project: PortfolioProject) => void;
  onDeleteProject: (projectId: string) => void;
  onDeleteInquiry: (inquiryId: string) => void;
  onResetDefaults: () => void;
}

const CATEGORIES: ProjectCategory[] = ['Full-Stack', 'AI / ML', 'Web'];

const EMPTY_PROJECT: PortfolioProject = {
  id: '',
  title: '',
  client: '',
  year: '2026',
  category: 'Full-Stack',
  projectType: 'Individual Project',
  summary: '',
  description: '',
  challenge: '',
  outcome: '',
  role: 'Software Developer',
  deliverables: ['React', 'Node.js'],
  features: [],
  visualType: 'specimen',
  imageUrl: '',
  imageAlt: '',
  liveUrl: '',
  metrics: [
    { label: 'Format', value: 'Web App' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Built' },
  ],
};

export function EditorDrawer({
  open,
  initialTab = 'profile',
  initialProjectId = null,
  data,
  inquiries,
  onClose,
  onUpdateProfile,
  onToggleTheme,
  onSaveProject,
  onDeleteProject,
  onDeleteInquiry,
  onResetDefaults,
}: EditorDrawerProps) {
  const [tab, setTab] = useState<EditorTab>(initialTab);
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const [deliverablesInput, setDeliverablesInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setConfirmReset(false);
      if (initialProjectId) {
        const match = data.projects.find((p) => p.id === initialProjectId);
        if (match) {
          setEditingProject({ ...match });
          setDeliverablesInput(match.deliverables.join(', '));
          setTab('projects');
        }
      } else {
        setEditingProject(null);
      }
    }
  }, [open, initialTab, initialProjectId, data.projects]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof PortfolioProfile>(key: K, value: PortfolioProfile[K]) => {
    onUpdateProfile({ ...data.profile, [key]: value });
  };

  const startNewProject = () => {
    const newId = `project-${Date.now()}`;
    setEditingProject({ ...EMPTY_PROJECT, id: newId });
    setDeliverablesInput('Product Design, Prototyping, Development');
  };

  const startEditProject = (project: PortfolioProject) => {
    setEditingProject({ ...project });
    setDeliverablesInput(project.deliverables.join(', '));
  };

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title.trim()) return;
    const deliverables = deliverablesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSaveProject({
      ...editingProject,
      title: editingProject.title.trim(),
      client: editingProject.client.trim() || 'Independent',
      summary: editingProject.summary.trim() || 'Selected case study.',
      description: editingProject.description.trim() || editingProject.summary.trim(),
      challenge: editingProject.challenge.trim() || 'Define a clear structure for complex workflows.',
      outcome: editingProject.outcome.trim() || 'Delivered a responsive, accessible production release.',
      imageAlt: editingProject.imageAlt.trim() || editingProject.title.trim(),
      deliverables: deliverables.length > 0 ? deliverables : ['Design'],
      visualType: editingProject.imageUrl?.trim() ? editingProject.visualType : 'specimen',
    });
    setEditingProject(null);
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm rounded-lg bg-zinc-50 dark:bg-[#0B0B0D] border border-zinc-200 dark:border-white/[0.1] text-[#09090B] dark:text-[#F4F4F5] placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-colors';
  const labelClass = 'block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[3px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Customize portfolio"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[460px] h-full bg-white dark:bg-[#111113] border-l border-zinc-200 dark:border-white/[0.08] flex flex-col animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-zinc-200 dark:border-white/[0.08] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5]">
              Customize Portfolio
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Changes save automatically in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#09090B] dark:text-[#F4F4F5] hover:bg-zinc-100 dark:hover:bg-white/[0.08] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-[#18181B]">
            {(['profile', 'projects', 'inbox'] as EditorTab[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setTab(item);
                  setEditingProject(null);
                }}
                className={`py-2 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap capitalize ${
                  tab === item
                    ? 'bg-white dark:bg-[#27272A] text-[#09090B] dark:text-white shadow-xs'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-[#09090B] dark:hover:text-white'
                }`}
              >
                {item === 'inbox' ? `Inbox (${inquiries.length})` : item}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {tab === 'profile' && (
            <div className="space-y-5">
              {/* Theme Switch */}
              <div className="pb-5 border-b border-zinc-200 dark:border-white/[0.08] flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-[#09090B] dark:text-[#F4F4F5]">
                    Appearance
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    Switch between obsidian dark and light canvas
                  </div>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-[#18181B]">
                  <button
                    type="button"
                    onClick={() => onToggleTheme('light')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                      data.theme === 'light'
                        ? 'bg-white text-[#09090B] shadow-xs'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleTheme('dark')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                      data.theme === 'dark'
                        ? 'bg-[#27272A] text-white shadow-xs'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    Dark
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ed-wordmark" className={labelClass}>
                    Brand Wordmark
                  </label>
                  <input
                    id="ed-wordmark"
                    type="text"
                    value={data.profile.wordmark}
                    onChange={(e) => updateField('wordmark', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ed-fullName" className={labelClass}>
                    Full Name
                  </label>
                  <input
                    id="ed-fullName"
                    type="text"
                    value={data.profile.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ed-role" className={labelClass}>
                  Discipline / Role Line
                </label>
                <input
                  id="ed-role"
                  type="text"
                  value={data.profile.roleLine}
                  onChange={(e) => updateField('roleLine', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-location" className={labelClass}>
                  Location
                </label>
                <input
                  id="ed-location"
                  type="text"
                  value={data.profile.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-headline" className={labelClass}>
                  Hero Headline
                </label>
                <input
                  id="ed-headline"
                  type="text"
                  value={data.profile.heroHeadline}
                  onChange={(e) => updateField('heroHeadline', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-accent" className={labelClass}>
                  Hero Accent Phrase
                </label>
                <input
                  id="ed-accent"
                  type="text"
                  value={data.profile.heroAccent}
                  onChange={(e) => updateField('heroAccent', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-lead" className={labelClass}>
                  Hero Lead Copy
                </label>
                <textarea
                  id="ed-lead"
                  rows={3}
                  value={data.profile.heroLead}
                  onChange={(e) => updateField('heroLead', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-email" className={labelClass}>
                  Contact Email
                </label>
                <input
                  id="ed-email"
                  type="email"
                  value={data.profile.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-phone" className={labelClass}>
                  Phone Number
                </label>
                <input
                  id="ed-phone"
                  type="tel"
                  value={data.profile.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-availability" className={labelClass}>
                  Availability Note
                </label>
                <input
                  id="ed-availability"
                  type="text"
                  value={data.profile.availabilityNote}
                  onChange={(e) => updateField('availabilityNote', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ed-bio" className={labelClass}>
                  About Bio
                </label>
                <textarea
                  id="ed-bio"
                  rows={4}
                  value={data.profile.aboutBio}
                  onChange={(e) => updateField('aboutBio', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {tab === 'projects' && !editingProject && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-[#5A606B] dark:text-[#9CA3AF]">
                  {data.projects.length} selected {data.projects.length === 1 ? 'work' : 'works'}
                </p>
                <button
                  type="button"
                  onClick={startNewProject}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add project
                </button>
              </div>

              <div className="divide-y divide-zinc-200 dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
                {data.projects.map((project) => (
                  <div
                    key={project.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#09090B] dark:text-[#F4F4F5] truncate">
                        {project.title}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
                        {project.category} · {project.year}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditProject(project)}
                        className="px-2.5 py-1.5 text-xs font-medium text-[#3B82F6] hover:bg-blue-500/10 rounded-md cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${project.title}`}
                        onClick={() => onDeleteProject(project.id)}
                        className="p-1.5 text-zinc-500 hover:text-red-500 rounded-md hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'projects' && editingProject && (
            <form onSubmit={handleProjectSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#F4F4F5]">
                  {data.projects.some((p) => p.id === editingProject.id)
                    ? 'Edit Project'
                    : 'New Project'}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="text-xs text-zinc-500 dark:text-zinc-400 hover:underline cursor-pointer"
                >
                  Back to list
                </button>
              </div>

              <div>
                <label htmlFor="proj-title" className={labelClass}>
                  Title
                </label>
                <input
                  id="proj-title"
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, title: e.target.value })
                  }
                  placeholder="e.g. Atlas Design System"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="proj-client" className={labelClass}>
                    Client
                  </label>
                  <input
                    id="proj-client"
                    type="text"
                    value={editingProject.client}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, client: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="proj-year" className={labelClass}>
                    Year
                  </label>
                  <input
                    id="proj-year"
                    type="text"
                    value={editingProject.year}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, year: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="proj-category" className={labelClass}>
                    Category
                  </label>
                  <select
                    id="proj-category"
                    value={editingProject.category}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className={inputClass}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="proj-visual" className={labelClass}>
                    Card Visual
                  </label>
                  <select
                    id="proj-visual"
                    value={editingProject.visualType}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        visualType: e.target.value as 'image' | 'specimen',
                      })
                    }
                    className={inputClass}
                  >
                    <option value="specimen">Typographic Specimen</option>
                    <option value="image">Image URL</option>
                  </select>
                </div>
              </div>

              {editingProject.visualType === 'image' && (
                <div>
                  <label htmlFor="proj-img" className={labelClass}>
                    Image URL
                  </label>
                  <input
                    id="proj-img"
                    type="text"
                    value={editingProject.imageUrl || ''}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, imageUrl: e.target.value })
                    }
                    placeholder="/src/assets/images/..."
                    className={inputClass}
                  />
                </div>
              )}

              <div>
                <label htmlFor="proj-summary" className={labelClass}>
                  Short Summary (card line)
                </label>
                <input
                  id="proj-summary"
                  type="text"
                  value={editingProject.summary}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, summary: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="proj-desc" className={labelClass}>
                  Case Study Overview
                </label>
                <textarea
                  id="proj-desc"
                  rows={3}
                  value={editingProject.description}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, description: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="proj-deliv" className={labelClass}>
                  Deliverables (comma separated)
                </label>
                <input
                  id="proj-deliv"
                  type="text"
                  value={deliverablesInput}
                  onChange={(e) => setDeliverablesInput(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 text-sm font-semibold text-white bg-[#09090B] dark:bg-[#F4F4F5] dark:text-[#09090B] rounded-lg hover:bg-[#2563EB] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Save Project
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="py-2.5 px-4 text-sm font-medium text-zinc-500 dark:text-zinc-400 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.08] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {tab === 'inbox' && (
            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <div className="py-12 text-center border border-dashed border-zinc-300 dark:border-white/[0.12] rounded-xl">
                  <p className="text-sm font-medium text-[#09090B] dark:text-[#F4F4F5]">
                    No inquiries yet
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-[240px] mx-auto">
                    Messages sent through the contact form will appear here.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-zinc-200 dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
                  {inquiries.map((msg) => (
                    <div key={msg.id} className="py-4 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-medium text-[#09090B] dark:text-[#F4F4F5]">
                            {msg.name}
                          </div>
                          <div className="text-xs text-zinc-500 dark:text-zinc-400">
                            {msg.email} · {msg.scope}
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={`Delete inquiry from ${msg.name}`}
                          onClick={() => onDeleteInquiry(msg.id)}
                          className="p-1.5 text-zinc-500 hover:text-red-500 rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {msg.message}
                      </p>
                      <div className="text-[11px] font-mono tabular-nums text-zinc-500">
                        {msg.submittedAt}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-zinc-200 dark:border-white/[0.08] flex items-center justify-between gap-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-[#09090B] dark:hover:text-[#F4F4F5] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset defaults
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-red-500 font-medium">Restore starter content?</span>
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  setConfirmReset(false);
                }}
                className="font-semibold text-red-500 hover:underline cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-zinc-500 hover:underline cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#09090B] dark:bg-[#F4F4F5] dark:text-[#09090B] rounded-lg cursor-pointer"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
