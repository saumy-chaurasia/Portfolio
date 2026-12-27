import { ArrowUpRight } from 'lucide-react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  source?: 'gemini-online' | 'offline';
  sources?: Array<{ url: string; title?: string }>;
  outOfScope?: boolean;
}

export const STARTER_QUESTIONS = [
  'Who is Saumy?',
  'Tell me about K4kissan',
  'What are his 16 technical skills?',
  'Video editing & tutoring work?',
  'Latest trends in web development',
  'How can I contact him?',
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    content:
      "Hi! I'm **Saumy.Ai**.\n\n• **Online Mode**: I search the web live to research answers and compare tech.\n• **Offline Mode**: I answer strictly using Saumy's authentic portfolio details (projects, skills, SRMCEM education, leadership, and contact details).\n\nAsk me anything!",
    source: 'gemini-online',
  },
];

export function FormattedInline({ text }: { text: string }) {
  const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  const parts: (string | { type: 'link'; text: string; url: string })[] = [];

  let lastIdx = 0;
  let match;
  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    parts.push({ type: 'link', text: match[1], url: match[2] });
    lastIdx = linkRegex.lastIndex;
  }
  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }

  return (
    <>
      {parts.map((part, pIdx) => {
        if (typeof part === 'string') {
          const subSegments = part.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
          return subSegments.map((sub, sIdx) => {
            if (sub.startsWith('**') && sub.endsWith('**') && sub.length > 4) {
              return (
                <strong key={`${pIdx}-${sIdx}`} className="font-semibold text-[#09090B] dark:text-white">
                  {sub.slice(2, -2)}
                </strong>
              );
            }
            if (sub.startsWith('`') && sub.endsWith('`') && sub.length > 2) {
              return (
                <code
                  key={`${pIdx}-${sIdx}`}
                  className="px-1 py-0.5 rounded bg-zinc-200/70 dark:bg-white/10 font-mono text-[11px] text-[#2563EB] dark:text-[#60A5FA]"
                >
                  {sub.slice(1, -1)}
                </code>
              );
            }
            return <span key={`${pIdx}-${sIdx}`}>{sub}</span>;
          });
        }
        if (part.type === 'link') {
          return (
            <a
              key={pIdx}
              href={part.url}
              target="_blank"
              rel="noreferrer"
              className="text-[#2563EB] dark:text-[#60A5FA] underline hover:opacity-85 inline-flex items-center gap-0.5"
            >
              <span>{part.text}</span>
              <ArrowUpRight className="w-3 h-3 inline-block" />
            </a>
          );
        }
        return null;
      })}
    </>
  );
}

export function FormattedText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={lineIdx} className="font-heading text-xs sm:text-sm font-bold text-[#09090B] dark:text-white mt-2 mb-1">
              <FormattedInline text={trimmed.slice(4)} />
            </h4>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h3 key={lineIdx} className="font-heading text-sm sm:text-[15px] font-bold text-[#09090B] dark:text-white mt-2.5 mb-1">
              <FormattedInline text={trimmed.slice(3)} />
            </h3>
          );
        }
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 pl-1 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA] shrink-0 mt-2" />
              <div className="flex-1">
                <FormattedInline text={trimmed.slice(2)} />
              </div>
            </div>
          );
        }
        return (
          <p key={lineIdx} className="leading-relaxed">
            <FormattedInline text={line} />
          </p>
        );
      })}
    </div>
  );
}
