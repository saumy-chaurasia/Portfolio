import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowDown, ArrowUpRight, Globe, RotateCcw, Send, Sparkles, Wifi, WifiOff, X } from 'lucide-react';
import { FaInstagram, FaLinkedin } from 'react-icons/fa6';
import { answerSaumyOffline, SAUMY_SOCIAL_REDIRECTS } from '../data/saumyKnowledge';
import {
  FormattedText,
  INITIAL_MESSAGES,
  STARTER_QUESTIONS,
  type ChatMessage,
} from './chatbot/MessageContent';
import { useChatbotConnection } from './chatbot/useChatbotConnection';

const AVATAR_CUTOUT_SRC = '/assets/aistudio/saumy_avatar_cutout.png';
const AVATAR_WAVE_BODY_SRC = '/assets/aistudio/saumy_wave_body_cutout.png';
const AVATAR_WAVE_HAND_SRC = '/assets/aistudio/saumy_wave_hand_cutout.png';
const AVATAR_POINT_DOWN_SRC = '/assets/aistudio/saumy_point_down_cutout.png';
const AVATAR_NAMASTE_SRC = '/assets/aistudio/saumy_namaste_cutout.png';
const AVATAR_SRC = '/src/assets/images/saumy_cute_avatar_1798215754645.jpg';
const IDLE_SCROLL_HINT_MS = 60_000;
const DOUBLE_TAP_WINDOW_MS = 420;
const CLICK_OPEN_DELAY_MS = 290;

interface DockPosition {
  side: 'left' | 'right';
  topPx: number;
}

interface SaumyChatbotProps {
  linkedinUrl?: string;
  instagramUrl?: string;
}

export function SaumyChatbot({
  linkedinUrl = SAUMY_SOCIAL_REDIRECTS.linkedin,
  instagramUrl = SAUMY_SOCIAL_REDIRECTS.instagram,
}: SaumyChatbotProps) {
  const [visible, setVisible] = useState(false);
  const [atBottom, setAtBottom] = useState(false);
  const [idleNudge, setIdleNudge] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const { setSimulatedOffline, effectiveOnline } = useChatbotConnection();

  // Drag / Reposition state (double-tap & drag or press & drag to any side of the screen)
  const [dockPos, setDockPos] = useState<DockPosition | null>(null);
  const [dragCoords, setDragCoords] = useState<{ x: number; y: number } | null>(null);
  const [dragArmed, setDragArmed] = useState(false);

  const launcherBtnRef = useRef<HTMLButtonElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const lastTapTimeRef = useRef(0);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const armedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestCoordsRef = useRef<{ x: number; y: number } | null>(null);
  const suppressNextClickRef = useRef(false);

  // Preload expressive pop-out cutouts
  useEffect(() => {
    for (const src of [
      AVATAR_CUTOUT_SRC,
      AVATAR_WAVE_BODY_SRC,
      AVATAR_WAVE_HAND_SRC,
      AVATAR_POINT_DOWN_SRC,
      AVATAR_NAMASTE_SRC,
    ]) {
      const img = new Image();
      img.src = src;
    }
  }, []);

  useEffect(() => {
    const clampTop = (top: number) => {
      const orbSize = window.innerWidth >= 640 ? 60 : 54;
      const minTop = 96; // Stay cleanly below navbar + pop-out head clearance
      const maxTop = Math.max(minTop, window.innerHeight - orbSize - 20);
      return Math.min(maxTop, Math.max(minTop, top));
    };

    const checkPosition = () => {
      // Visible from the 2nd page (#portfolio) onward
      const portfolioEl = document.getElementById('portfolio');
      if (!portfolioEl) {
        setVisible(false);
        setAtBottom(false);
        return;
      }
      const rect = portfolioEl.getBoundingClientRect();
      const arrivedSecondPage = rect.top <= window.innerHeight * 0.5;
      setVisible(arrivedSecondPage);
      if (!arrivedSecondPage) {
        setOpen(false);
        setAtBottom(false);
        setHovered(false);
        setDragArmed(false);
        setDragCoords(null);
        latestCoordsRef.current = null;
        return;
      }

      const contactEl = document.getElementById('contact');
      const docBottomReached =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 120;
      const contactBottomVisible = contactEl
        ? contactEl.getBoundingClientRect().bottom <= window.innerHeight + 60
        : false;

      setAtBottom(docBottomReached || contactBottomVisible);
    };

    const handleResize = () => {
      checkPosition();
      setDockPos((prev) =>
        prev ? { ...prev, topPx: clampTop(prev.topPx) } : prev
      );
    };

    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkPosition);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Trigger downward scroll indicator if visitor stays still > 1 minute (60s)
  useEffect(() => {
    if (!visible || open || atBottom || Boolean(dragCoords)) {
      setIdleNudge(false);
      return;
    }

    let timer: ReturnType<typeof setTimeout>;
    const resetIdleTimer = () => {
      setIdleNudge(false);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setIdleNudge(true);
      }, IDLE_SCROLL_HINT_MS);
    };

    resetIdleTimer();
    const events: (keyof WindowEventMap)[] = [
      'scroll',
      'mousemove',
      'pointerdown',
      'keydown',
      'touchstart',
      'wheel',
    ];
    events.forEach((evt) =>
      window.addEventListener(evt, resetIdleTimer, { passive: true })
    );

    return () => {
      clearTimeout(timer);
      events.forEach((evt) => window.removeEventListener(evt, resetIdleTimer));
    };
  }, [visible, open, atBottom, dragCoords]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (armedTimerRef.current) clearTimeout(armedTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 140);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  const handleScrollDownCue = () => {
    setIdleNudge(false);
    window.scrollBy({
      top: Math.round(window.innerHeight * 0.78),
      behavior: 'smooth',
    });
  };

  const armRepositionTimeout = () => {
    if (armedTimerRef.current) clearTimeout(armedTimerRef.current);
    armedTimerRef.current = setTimeout(() => {
      setDragArmed(false);
    }, 6000);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const btn = launcherBtnRef.current;
    if (!btn) return;

    const now = Date.now();
    const isDoubleTap = now - lastTapTimeRef.current <= DOUBLE_TAP_WINDOW_MS;
    lastTapTimeRef.current = now;

    if (isDoubleTap) {
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      suppressNextClickRef.current = true;
      setDragArmed(true);
      armRepositionTimeout();
    }

    const rect = btn.getBoundingClientRect();
    const pointerId = e.pointerId;
    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    const orbSize = rect.width || 60;
    const moveThreshold = isDoubleTap || dragArmed ? 3 : 7;
    let moved = false;

    const onWindowPointerMove = (moveEvt: PointerEvent) => {
      if (moveEvt.pointerId !== pointerId) return;
      const dist = Math.hypot(
        moveEvt.clientX - startClientX,
        moveEvt.clientY - startClientY
      );
      if (!moved && dist < moveThreshold) return;

      if (!moved) {
        moved = true;
        suppressNextClickRef.current = true;
        if (openTimerRef.current) {
          clearTimeout(openTimerRef.current);
          openTimerRef.current = null;
        }
        setHovered(false);
      }

      const edgePad = 12;
      const minTop = 92;
      const maxTop = Math.max(minTop, window.innerHeight - orbSize - 16);
      const maxLeft = Math.max(edgePad, window.innerWidth - orbSize - edgePad);

      const nextX = Math.min(
        maxLeft,
        Math.max(edgePad, moveEvt.clientX - offsetX)
      );
      const nextY = Math.min(
        maxTop,
        Math.max(minTop, moveEvt.clientY - offsetY)
      );

      const coords = { x: nextX, y: nextY };
      latestCoordsRef.current = coords;
      setDragCoords(coords);
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerUp);
    };

    const onWindowPointerUp = (upEvt: PointerEvent) => {
      if (upEvt.pointerId !== pointerId) return;
      cleanupListeners();

      if (moved && latestCoordsRef.current) {
        const finalCoords = latestCoordsRef.current;
        const centerX = finalCoords.x + orbSize / 2;
        const minTop = 96;
        const maxTop = Math.max(minTop, window.innerHeight - orbSize - 20);
        const clampedY = Math.min(maxTop, Math.max(minTop, finalCoords.y));
        const side: 'left' | 'right' =
          centerX < window.innerWidth / 2 ? 'left' : 'right';

        setDockPos({ side, topPx: clampedY });
        setDragCoords(null);
        latestCoordsRef.current = null;
        setDragArmed(false);
        lastTapTimeRef.current = 0;
        if (armedTimerRef.current) clearTimeout(armedTimerRef.current);
        setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 160);
      } else if (isDoubleTap) {
        // Double-tap released cleanly: keep drag armed so next touch/press drags immediately
        armRepositionTimeout();
        setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 160);
      }
    };

    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);
  };

  const handleLauncherClick = () => {
    if (suppressNextClickRef.current || dragArmed || latestCoordsRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    openTimerRef.current = setTimeout(() => {
      openTimerRef.current = null;
      if (
        suppressNextClickRef.current ||
        dragArmed ||
        latestCoordsRef.current
      ) {
        return;
      }
      setHovered(false);
      setOpen(true);
    }, CLICK_OPEN_DELAY_MS);
  };

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: question,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    // If Offline Mode (visitor disconnected or simulated offline test)
    if (!effectiveOnline) {
      await new Promise((r) => setTimeout(r, 160));
      const offline = answerSaumyOffline(question);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: offline.reply,
          source: 'offline',
          outOfScope: offline.outOfScope,
        },
      ]);
      setLoading(false);
      return;
    }

    // Online Mode: Live AI chatbot with web search research
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: question,
          mode: 'online',
          history: nextHistory.slice(-8).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      clearTimeout(timeout);

      if (res.ok) {
        const data = (await res.json()) as {
          reply?: string;
          sources?: Array<{ url: string; title?: string }>;
          source?: 'gemini-online' | 'offline';
          outOfScope?: boolean;
        };

        if (data?.reply) {
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              role: 'assistant',
              content: data.reply || '',
              source: data.source || 'gemini-online',
              sources: data.sources || [],
              outOfScope: Boolean(data.outOfScope),
            },
          ]);
          setLoading(false);
          return;
        }
      }
    } catch {
      // Offline fallback if fetch threw or connection dropped
    }

    const offline = answerSaumyOffline(question);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: offline.reply,
        source: 'offline',
        outOfScope: offline.outOfScope,
      },
    ]);
    setLoading(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput('');
  };

  const isDragging = Boolean(dragCoords);
  const currentSide: 'left' | 'right' = dragCoords
    ? dragCoords.x + 30 < (typeof window !== 'undefined' ? window.innerWidth / 2 : 500)
      ? 'left'
      : 'right'
    : dockPos?.side ?? 'right';
  const isLeftSide = currentSide === 'left';

  // Active expressive pose & motion priority:
  // Hover (steady smiling body + waving hand only + "Hey!\nI'm Saumy.Ai") > Bottom of Contact (Namaste + "Thank You!") > Idle >60s (point down index finger) > Lively smile
  const activeAvatarSrc = hovered
    ? AVATAR_WAVE_BODY_SRC
    : atBottom
      ? AVATAR_NAMASTE_SRC
      : idleNudge
        ? AVATAR_POINT_DOWN_SRC
        : AVATAR_CUTOUT_SRC;

  const avatarMotionClass = hovered
    ? ''
    : atBottom
      ? 'animate-avatar-namaste'
      : idleNudge
        ? 'animate-avatar-scroll-nudge'
        : 'animate-avatar-lively';

  const bubbleMode = isDragging
    ? null
    : hovered
      ? 'hover'
      : atBottom
        ? 'bottom'
        : null;

  const launcherPositionClass = !dragCoords && !dockPos
    ? 'bottom-5 right-5 sm:bottom-6 sm:right-6'
    : '';

  const launcherPositionStyle = dragCoords
    ? { left: `${dragCoords.x}px`, top: `${dragCoords.y}px` }
    : dockPos
      ? dockPos.side === 'left'
        ? { left: '20px', top: `${dockPos.topPx}px` }
        : { right: '20px', top: `${dockPos.topPx}px` }
      : undefined;

  return (
    <>
      {/* Floating Pop-Out Avatar Launcher (visible from 2nd page onward; double-tap & drag to either side) */}
      {!open && (
        <div
          aria-hidden={!visible}
          style={launcherPositionStyle}
          className={`fixed z-40 group flex flex-col ${
            isLeftSide ? 'items-start' : 'items-end'
          } gap-2 ${
            isDragging ? '' : 'transition-all duration-300 ease-out'
          } ${launcherPositionClass} ${
            visible
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-6 pointer-events-none'
          }`}
        >
          <div className="relative flex items-end">
            {/* Drag-armed helper pill (positioned outside orb bounds so drag tracks 1:1) */}
            <span
              aria-hidden="true"
              className={`pointer-events-none select-none transition-all duration-200 absolute bottom-2 ${
                isLeftSide ? 'left-[calc(100%+10px)]' : 'right-[calc(100%+10px)]'
              } px-3 py-1 rounded-full bg-white text-zinc-900 text-[11px] font-semibold tracking-[-0.01em] shadow-[0_8px_24px_rgba(0,0,0,0.22)] border border-zinc-200/90 whitespace-nowrap ${
                dragArmed && !isDragging
                  ? 'opacity-100 translate-x-0'
                  : isLeftSide
                    ? 'opacity-0 -translate-x-2'
                    : 'opacity-0 translate-x-2'
              }`}
            >
              Drag to any side
            </span>

            {/* Speech Bubble ("Hey!\nI'm Saumy.Ai" on hover, "Thank You!" at end of Contact) */}
            {bubbleMode && visible && (
              <div
                key={bubbleMode}
                role="status"
                aria-live="polite"
                className={`animate-speech-bubble pointer-events-none select-none absolute ${
                  bubbleMode === 'hover' ? '-top-12' : '-top-9'
                } ${
                  isLeftSide
                    ? 'left-[54px] sm:left-[60px] rounded-2xl rounded-bl-sm'
                    : 'right-[54px] sm:right-[60px] rounded-2xl rounded-br-sm'
                } px-3.5 py-2 bg-white text-zinc-900 text-xs font-semibold leading-snug tracking-[-0.01em] shadow-[0_12px_28px_-6px_rgba(0,0,0,0.25)] dark:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.6)] border border-zinc-200/90 whitespace-nowrap`}
              >
                {bubbleMode === 'hover' ? (
                  <>
                    <span className="block font-bold text-zinc-950">Hey!</span>
                    <span className="block font-semibold text-zinc-800">I&apos;m Saumy.Ai</span>
                  </>
                ) : (
                  <span className="font-bold text-zinc-950">Thank You!</span>
                )}
                {/* Speech bubble tail pointing toward Saumy */}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 ${
                    isLeftSide ? 'left-2.5' : 'right-2.5'
                  } w-2.5 h-2.5 rotate-45 bg-white border-r border-b border-zinc-200/90`}
                />
              </div>
            )}

            {/* Idle > 60s Scroll-Down Prompt Pill + Arrow */}
            {idleNudge && !atBottom && !hovered && !isDragging && !dragArmed && visible && (
              <button
                type="button"
                onClick={handleScrollDownCue}
                aria-label="Scroll down to continue exploring"
                className={`animate-speech-bubble absolute bottom-1.5 ${
                  isLeftSide ? 'left-[calc(100%+10px)]' : 'right-[calc(100%+10px)]'
                } inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-zinc-900 border border-zinc-200/90 text-[11px] font-semibold shadow-[0_10px_28px_-6px_rgba(37,99,235,0.35)] whitespace-nowrap transition-colors cursor-pointer`}
              >
                <span>Scroll down</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#2563EB] animate-arrow-down" />
              </button>
            )}

            {/* Circular Pedestal + Neck-Out Pop-Out Avatar (double-tap & drag to reposition anywhere on screen side) */}
            <button
              ref={launcherBtnRef}
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={handleLauncherClick}
              onPointerDown={handlePointerDown}
              onMouseEnter={() => {
                if (!isDragging) setHovered(true);
              }}
              onMouseLeave={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={() => setHovered(false)}
              aria-label="Open Saumy.Ai chat assistant"
              className={`relative w-[54px] h-[54px] sm:w-[60px] sm:h-[60px] rounded-full select-none touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#09090B] ${
                isDragging
                  ? 'cursor-grabbing scale-110'
                  : dragArmed
                    ? 'cursor-grab scale-105 ring-2 ring-[#60A5FA] ring-offset-2 ring-offset-transparent transition-transform duration-200'
                    : 'cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.03] active:scale-95'
              }`}
            >
              {/* Extended hit target covering pop-out head & neck so grabbing the head also triggers hover/tap/drag */}
              <span
                aria-hidden="true"
                className="absolute -top-11 inset-x-1 bottom-0 rounded-full"
              />

              {/* Soft ambient glowing aura behind orb */}
              <span
                aria-hidden="true"
                className="pointer-events-none animate-orb-halo absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#2563EB]/45 via-[#60A5FA]/35 to-[#38BDF8]/40 blur-md"
              />

              {/* Circular rim + glossy radial dark-blue backdrop */}
              <span
                aria-hidden="true"
                className="pointer-events-none relative block w-full h-full rounded-full p-[2.5px] bg-gradient-to-br from-[#93C5FD] via-[#3B82F6] to-[#1D4ED8] shadow-[0_14px_34px_-6px_rgba(37,99,235,0.68)]"
              >
                <span className="relative block w-full h-full rounded-full overflow-hidden bg-[radial-gradient(circle_at_30%_22%,#3B82F6_0%,#1E293B_50%,#09090B_100%)]">
                  <span className="absolute inset-x-1 top-1 h-1/2 rounded-full bg-gradient-to-b from-white/35 to-transparent" />
                </span>
              </span>

              {/* Pop-Out Cutout Layer: only neck, head, and waving hand above circle; shoulders stay inside orb */}
              <span
                aria-hidden="true"
                className="avatar-popout-clip pointer-events-none absolute bottom-[2.5px] left-1/2 -translate-x-1/2 w-[111px] h-[108px] sm:w-[124px] sm:h-[120px] flex items-end justify-center"
              >
                <span className="relative mb-[-10px] sm:mb-[-12px] w-[64px] h-[92px] sm:w-[72px] sm:h-[104px] shrink-0">
                  <img
                    src={activeAvatarSrc}
                    alt="Saumy.Ai avatar"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className={`${avatarMotionClass} w-full h-full max-w-none object-contain object-bottom drop-shadow-[0_5px_10px_rgba(0,0,0,0.42)] transition-transform duration-300 ease-out`}
                  />
                  {/* Isolated hand layer waves ONLY the hand on hover while head & body stay still */}
                  <img
                    src={AVATAR_WAVE_HAND_SRC}
                    alt=""
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full max-w-none object-contain object-bottom pointer-events-none transition-opacity duration-200 ${
                      hovered ? 'opacity-100 animate-hand-wave-only' : 'opacity-0'
                    }`}
                  />
                </span>
                {/* Soft inner lower-orb shadow so lower jacket blends seamlessly into the sphere */}
                <span className="absolute inset-x-[27%] bottom-0 h-[18px] bg-gradient-to-t from-[#09090B]/65 via-[#09090B]/15 to-transparent" />
              </span>

              {/* Online availability dot */}
              <span
                aria-hidden="true"
                title={effectiveOnline ? 'Online · Live AI' : 'Offline Mode'}
                className={`pointer-events-none absolute bottom-0 right-0 z-20 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 border-white dark:border-[#09090B] shadow-sm transition-colors duration-200 ${
                  effectiveOnline ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
            </button>
          </div>

          {/* Dedicated downward scroll chevron beneath orb when idle > 60s */}
          {idleNudge && !atBottom && !hovered && !isDragging && !dragArmed && visible && (
            <button
              type="button"
              onClick={handleScrollDownCue}
              aria-label="Scroll down"
              className={`${
                isLeftSide ? 'ml-3.5 sm:ml-4' : 'mr-3.5 sm:mr-4'
              } inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#2563EB]/90 text-white shadow-md hover:bg-[#1D4ED8] transition-colors cursor-pointer animate-arrow-down`}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Right-Side Q&A Sidebar */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[3px] animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Saumy.Ai Assistant"
          onClick={() => setOpen(false)}
        >
          <aside
            className="w-full max-w-[430px] h-full bg-white dark:bg-[#111113] border-l border-zinc-200 dark:border-white/[0.08] flex flex-col shadow-2xl animate-drawer-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sidebar Header */}
            <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-white/[0.08] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-full p-[2px] bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] shrink-0">
                  <img
                    src={AVATAR_SRC}
                    alt="Saumy.Ai avatar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full rounded-full object-cover bg-[#0F172A]"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-[#111113] transition-colors ${
                      effectiveOnline ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-base font-bold tracking-[-0.02em] text-[#09090B] dark:text-[#F4F4F5]">
                      Saumy.Ai
                    </span>
                    {/* Live Online / Offline Mode pill with simulation toggle */}
                    <button
                      type="button"
                      onClick={() => setSimulatedOffline((prev) => !prev)}
                      title={
                        effectiveOnline
                          ? 'Connected to Live AI & web research. Click to test offline mode.'
                          : 'Operating in Offline Mode (portfolio facts only). Click to reconnect live AI.'
                      }
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-mono font-medium tracking-tight border transition-colors cursor-pointer ${
                        effectiveOnline
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25 hover:bg-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25 hover:bg-amber-500/20'
                      }`}
                    >
                      {effectiveOnline ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <Wifi className="w-2.5 h-2.5" />
                          <span>Online · Live AI</span>
                        </>
                      ) : (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          <WifiOff className="w-2.5 h-2.5" />
                          <span>Offline Mode</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                    {effectiveOnline
                      ? 'Live AI with web research & portfolio intelligence'
                      : 'Strictly answering from verified portfolio facts'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="New chat"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-[#09090B] dark:hover:text-[#F4F4F5] hover:bg-zinc-100 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Saumy.Ai"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#09090B] dark:text-[#F4F4F5] hover:bg-zinc-100 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <img
                        src={AVATAR_SRC}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full object-cover shrink-0 mt-1 border border-zinc-200 dark:border-white/15"
                      />
                    )}
                    <div
                      className={`max-w-[86%] rounded-2xl px-4 py-3 text-[13.5px] ${
                        isUser
                          ? 'bg-[#2563EB] text-white rounded-br-sm'
                          : 'bg-zinc-100 dark:bg-[#19191E] text-zinc-700 dark:text-zinc-200 border border-zinc-200/80 dark:border-white/[0.07] rounded-bl-sm'
                      }`}
                    >
                      {isUser ? (
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <>
                          <FormattedText text={msg.content} />

                          {/* Grounded Web Sources (if web search research was used) */}
                          {msg.source === 'gemini-online' && msg.sources && msg.sources.length > 0 && (
                            <div className="mt-3 pt-2.5 border-t border-zinc-200/80 dark:border-white/[0.08] space-y-1.5">
                              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                                <Globe className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                                <span>Web Sources Researched ({msg.sources.length})</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {msg.sources.slice(0, 4).map((src, idx) => (
                                  <a
                                    key={idx}
                                    href={src.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                                  >
                                    <span className="max-w-[170px] truncate">{src.title || new URL(src.url).hostname}</span>
                                    <ArrowUpRight className="w-3 h-3 shrink-0 opacity-70" />
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Mode provenance tag */}
                          <div className="mt-2.5 pt-2 flex items-center justify-between border-t border-zinc-200/60 dark:border-white/[0.06] text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                            <span className="inline-flex items-center gap-1">
                              {msg.source === 'gemini-online' ? (
                                <>
                                  <Sparkles className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                                  <span>Live AI · Web Researched</span>
                                </>
                              ) : (
                                <>
                                  <WifiOff className="w-2.5 h-2.5 text-amber-500" />
                                  <span>Portfolio Record (Offline)</span>
                                </>
                              )}
                            </span>
                          </div>
                        </>
                      )}

                      {!isUser && msg.outOfScope && (
                        <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-white/[0.08] flex flex-wrap gap-2">
                          <a
                            href={linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
                          >
                            <FaLinkedin className="w-3.5 h-3.5" />
                            Ask on LinkedIn
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                          <a
                            href={instagramUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white text-xs font-semibold hover:opacity-95 transition-opacity"
                          >
                            <FaInstagram className="w-3.5 h-3.5" />
                            Ask on Instagram
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex items-start gap-2.5 justify-start">
                  <img
                    src={AVATAR_SRC}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover shrink-0 mt-1 border border-zinc-200 dark:border-white/15"
                  />
                  <div className="rounded-2xl rounded-bl-sm bg-zinc-100 dark:bg-[#19191E] border border-zinc-200/80 dark:border-white/[0.07] px-4 py-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    Thinking...
                  </div>
                </div>
              )}

              {messages.length === 1 && !loading && (
                <div className="pt-2 space-y-2">
                  <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    Try asking
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendQuestion(q)}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:border-[#3B82F6] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-pointer text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Bottom Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-[#0D0D10]"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    effectiveOnline
                      ? 'Ask about Saumy, his projects, or research live tech...'
                      : "Offline: ask about Saumy's projects, skills, education..."
                  }
                  maxLength={1000}
                  className="flex-1 px-4 py-2.5 text-sm rounded-xl bg-white dark:bg-[#15151A] border border-zinc-200 dark:border-white/[0.1] text-[#09090B] dark:text-[#F4F4F5] placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 disabled:cursor-not-allowed text-white transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}
