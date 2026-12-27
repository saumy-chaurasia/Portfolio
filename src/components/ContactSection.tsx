import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
} from 'react-icons/fa6';
import { InquiryMessage, PortfolioProfile } from '../types/portfolio';

interface ContactSectionProps {
  profile: PortfolioProfile;
  onSubmitInquiry: (inquiry: Omit<InquiryMessage, 'id' | 'submittedAt'>) => void;
}

const SCOPES = ['Internship', 'Full-Stack Project', 'AI / Web Tool', 'Hackathon Team', 'Collaboration', 'Other'];

export function ContactSection({ profile, onSubmitInquiry }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(SCOPES[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastDraftUrl, setLastDraftUrl] = useState('');
  const [error, setError] = useState('');
  const [isMobile] = useState(
    () =>
      typeof navigator !== 'undefined' &&
      /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent)
  );

  const buildComposeUrl = (subject: string, body?: string) => {
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = body ? encodeURIComponent(body) : '';
    if (isMobile) {
      return `mailto:${profile.email}?subject=${encodedSubject}${encodedBody ? `&body=${encodedBody}` : ''}`;
    }
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodedSubject}${encodedBody ? `&body=${encodedBody}` : ''}`;
  };

  const emailComposeUrl = buildComposeUrl('Portfolio Inquiry');
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Lucknow,+Uttar+Pradesh,+India';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email, and a short note about your inquiry.');
      return;
    }

    setError('');
    onSubmitInquiry({
      name: trimmedName,
      email: trimmedEmail,
      scope,
      message: trimmedMessage,
    });

    const subject = `[${scope}] Portfolio Inquiry from ${trimmedName}`;
    const formattedBody = `Hi Saumy,\n\n${trimmedMessage}\n\n---\nFrom: ${trimmedName}\nEmail: ${trimmedEmail}\nInquiry type: ${scope}`;
    const composeUrl = buildComposeUrl(subject, formattedBody);

    setLastDraftUrl(composeUrl);

    // Open Gmail compose (desktop) or mail app (mobile) via anchor click instead of window.open
    const link = document.createElement('a');
    link.href = composeUrl;
    if (!isMobile) {
      link.target = '_blank';
      link.rel = 'noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    link.remove();

    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  };

  const inputClass =
    'w-full px-4 py-3 text-sm rounded-xl bg-zinc-50 dark:bg-[#0B0B0E] border border-zinc-200 dark:border-white/[0.1] text-[#09090B] dark:text-[#F4F4F5] placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-colors';

  const actionBtnClass =
    'inline-flex items-center justify-center rounded-lg bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-300 hover:text-[#09090B] dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.16] transition-colors cursor-pointer shrink-0';

  return (
    <section
      id="contact"
      className="scroll-mt-16 py-20 md:py-28 border-t border-zinc-200 dark:border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              Contact
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.03] text-[#09090B] dark:text-[#F4F4F5]">
              Let&apos;s build something useful together.
            </h2>
            <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-[44ch]">
              {profile.availabilityNote}
            </p>

            <div className="space-y-3 pt-2">
              <div className="group rounded-2xl bg-white dark:bg-gradient-to-br dark:from-[#151519] dark:to-[#0F0F12] border border-zinc-200/90 dark:border-white/[0.08] p-4 flex items-center justify-between gap-3 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/12 border border-blue-500/20 text-blue-600 dark:text-blue-400 shrink-0">
                    <FaEnvelope className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                      Email
                    </div>
                    <a
                      href={emailComposeUrl}
                      target={isMobile ? undefined : '_blank'}
                      rel={isMobile ? undefined : 'noreferrer'}
                      className="block truncate font-medium text-sm text-[#09090B] dark:text-[#F4F4F5] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`${actionBtnClass} gap-1.5 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#3B82F6]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                  <a
                    href={emailComposeUrl}
                    target={isMobile ? undefined : '_blank'}
                    rel={isMobile ? undefined : 'noreferrer'}
                    aria-label="Compose email to Saumy Chaurasia"
                    title={isMobile ? 'Open mail app' : 'Compose in Gmail'}
                    className={`${actionBtnClass} w-8 h-8 group/arrow`}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              {profile.phone && (
                <div className="rounded-2xl bg-white dark:bg-gradient-to-br dark:from-[#151519] dark:to-[#0F0F12] border border-zinc-200/90 dark:border-white/[0.08] p-4 flex items-center gap-3.5 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)]">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/12 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <FaPhone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                      Phone
                    </div>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="font-mono text-sm font-medium tabular-nums text-[#09090B] dark:text-[#F4F4F5] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
              )}

              <div className="rounded-2xl bg-white dark:bg-gradient-to-br dark:from-[#151519] dark:to-[#0F0F12] border border-zinc-200/90 dark:border-white/[0.08] p-4 flex items-center justify-between gap-3 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500/12 border border-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
                    <FaLocationDot className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                      Location
                    </div>
                    <div className="text-sm font-medium text-[#09090B] dark:text-[#F4F4F5]">
                      {profile.location}
                    </div>
                  </div>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Lucknow, Uttar Pradesh on Google Maps"
                  title="Open in Google Maps"
                  className={`${actionBtnClass} w-8 h-8 group/arrow`}
                >
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5" />
                </a>
              </div>

            </div>
          </div>

          {/* Right column: Elevated Inquiry Card + GitHub & LinkedIn Cards */}
          <div className="lg:col-span-7 space-y-4">
            {submitted ? (
              <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#151519] dark:to-[#0E0E12] border border-zinc-200/90 dark:border-white/[0.09] shadow-[0_12px_36px_-16px_rgba(15,23,42,0.14)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_44px_-20px_rgba(0,0,0,0.65)] p-8 md:p-10 space-y-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent"
                />
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-500/12 border border-blue-500/20 text-[#3B82F6]">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#09090B] dark:text-[#F4F4F5]">
                  Ready to send in {isMobile ? 'your mail app' : 'Gmail'}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-[46ch]">
                  Your message has been pre-filled in {isMobile ? 'your email app' : 'a new Gmail tab'}.
                  If it didn&apos;t open automatically, click the button below to finish sending it.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={lastDraftUrl || emailComposeUrl}
                    target={isMobile ? undefined : '_blank'}
                    rel={isMobile ? undefined : 'noreferrer'}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] dark:bg-[#3B82F6] rounded-xl hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                  >
                    {isMobile ? 'Open Mail App' : 'Open in Gmail'}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#09090B] dark:bg-[#F4F4F5] dark:text-[#09090B] rounded-xl hover:bg-[#2563EB] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative overflow-hidden rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#151519] dark:to-[#0E0E12] border border-zinc-200/90 dark:border-white/[0.09] shadow-[0_12px_36px_-16px_rgba(15,23,42,0.14)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_44px_-20px_rgba(0,0,0,0.65)] p-6 md:p-8 space-y-5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-cyan-400 to-transparent"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="hidden sm:block">
                  <span className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                    Inquiry type
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SCOPES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setScope(item)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                          scope === item
                            ? 'bg-[#09090B] text-white border-[#09090B] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:border-[#F4F4F5]'
                            : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:border-zinc-400 dark:bg-[#0B0B0D] dark:text-zinc-400 dark:border-white/[0.08] dark:hover:text-[#F4F4F5]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick note about the role, project, or collaboration."
                    className={inputClass}
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-500">
                    {error}
                  </p>
                )}

                <div className="pt-1 flex items-center justify-between gap-4 flex-wrap">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] dark:bg-[#3B82F6] rounded-xl hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#111113]"
                  >
                    Send Message
                  </button>
                  <span className="hidden sm:inline text-xs text-zinc-500 dark:text-zinc-500">
                    Typically replies within 1–2 days.
                  </span>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {(profile.socials.some((s) => /instagram/i.test(s.label))
                ? profile.socials
                : [
                    ...profile.socials,
                    { label: 'Instagram', url: 'https://www.instagram.com/saumy_zone/' },
                  ]
              ).map((social) => {
                const isGithub = /github/i.test(social.label);
                const isInstagram = /instagram/i.test(social.label);
                const SocialIcon = isGithub
                  ? FaGithub
                  : isInstagram
                    ? FaInstagram
                    : FaLinkedin;
                const cardTheme = isGithub
                  ? 'bg-gradient-to-br from-[#24292F] to-[#111418] border-white/15'
                  : isInstagram
                    ? 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] border-white/15'
                    : 'bg-gradient-to-br from-[#0A66C2] to-[#004182] border-white/15';

                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`group relative overflow-hidden rounded-2xl border p-4 flex items-center justify-between gap-2 text-white shadow-[0_8px_22px_-12px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(0,0,0,0.55)] transition-all duration-200 whitespace-nowrap ${cardTheme}`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/30"
                    />
                    <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                      <SocialIcon className="w-4.5 h-4.5" />
                      {social.label}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
