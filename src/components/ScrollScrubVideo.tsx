import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface ScrollScrubVideoProps {
  src: string;
  poster?: string;
  ariaLabel: string;
  className?: string;
  startVisibility?: number;
  finishAtFraction?: number;
  clickPlaybackRate?: number;
  accentColor?: 'emerald' | 'blue';
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Interactive video card:
 * - Starts scrubbing forward once `startVisibility` (default 70%) of the card is visible.
 * - Scrolling down scrubs forward; scrolling up scrubs smoothly backward.
 * - Clicking plays/pauses automatically until the user scrolls again.
 */
export function ScrollScrubVideo({
  src,
  poster,
  ariaLabel,
  className = '',
  startVisibility = 0.7,
  finishAtFraction,
  clickPlaybackRate = 1,
  accentColor = 'emerald',
}: ScrollScrubVideoProps) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const modeRef = useRef<'scrub' | 'autoplay'>('scrub');
  const autoplayAnchorYRef = useRef(0);
  const targetTimeRef = useRef(0);
  const smoothedTimeRef = useRef(0);
  const rafRef = useRef(0);
  const lastScrollYRef = useRef(0);

  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    video.muted = true;
    video.playsInline = true;
    lastScrollYRef.current = window.scrollY;

    const computeScrollTarget = () => {
      if (!video.duration || !Number.isFinite(video.duration)) return null;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Start playing/scrubbing forward once `startVisibility` (70%) of the card height is visible on screen
      const startTop = vh - rect.height * startVisibility;
      const totalTravel =
        finishAtFraction != null
          ? Math.max(220, rect.height * finishAtFraction + vh * 0.18)
          : Math.max(260, startTop - -rect.height * 0.35);
      const ratio = clamp((startTop - rect.top) / totalTravel, 0, 1);

      return { ratio, time: ratio * Math.max(0, video.duration - 0.04) };
    };

    const tick = () => {
      if (modeRef.current === 'scrub' && video.readyState >= 1 && video.duration > 0) {
        const current = smoothedTimeRef.current;
        const target = targetTimeRef.current;
        const next = current + (target - current) * 0.26;
        smoothedTimeRef.current = Math.abs(target - next) < 0.008 ? target : next;

        if (!video.seeking && Math.abs(video.currentTime - smoothedTimeRef.current) > 0.025) {
          try {
            video.currentTime = smoothedTimeRef.current;
          } catch {
            // Ignore seek race before metadata ready
          }
        }
        setProgress(clamp(smoothedTimeRef.current / video.duration, 0, 1));
      } else if (modeRef.current === 'autoplay' && video.duration > 0) {
        smoothedTimeRef.current = video.currentTime;
        targetTimeRef.current = video.currentTime;
        setProgress(clamp(video.currentTime / video.duration, 0, 1));
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      const y = window.scrollY;
      // If user scrolls meaningfully after clicking autoplay, seamlessly resume scroll-scrubbing
      if (modeRef.current === 'autoplay' && Math.abs(y - autoplayAnchorYRef.current) > 20) {
        modeRef.current = 'scrub';
        video.pause();
        setIsAutoPlaying(false);
      }

      if (modeRef.current === 'scrub') {
        const computed = computeScrollTarget();
        if (computed) {
          targetTimeRef.current = computed.time;
        }
      }
      lastScrollYRef.current = y;
    };

    const handleLoadedMetadata = () => {
      const computed = computeScrollTarget();
      if (computed) {
        targetTimeRef.current = computed.time;
        smoothedTimeRef.current = computed.time;
        try {
          video.currentTime = computed.time;
        } catch {
          // Ignore initial seek race
        }
        setProgress(computed.ratio);
      }
    };

    const handleEnded = () => {
      if (modeRef.current === 'autoplay') {
        // Loop cleanly while in explicit click-to-play mode
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [src, startVisibility, finishAtFraction]);

  const handleClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (modeRef.current === 'autoplay' && !video.paused) {
      video.pause();
      modeRef.current = 'scrub';
      setIsAutoPlaying(false);
      return;
    }

    modeRef.current = 'autoplay';
    autoplayAnchorYRef.current = window.scrollY;
    if (video.duration && video.currentTime >= video.duration - 0.15) {
      video.currentTime = 0;
    }
    video.playbackRate = clickPlaybackRate;
    video
      .play()
      .then(() => {
        setIsAutoPlaying(true);
      })
      .catch(() => {
        setIsAutoPlaying(false);
      });
  };

  const ringClass =
    accentColor === 'blue' ? 'focus-visible:ring-cyan-400' : 'focus-visible:ring-emerald-500';
  const barGradient =
    accentColor === 'blue'
      ? 'from-blue-500 via-cyan-400 to-sky-300'
      : 'from-emerald-400 to-teal-300';

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={handleClick}
      aria-label={isAutoPlaying ? `Pause ${ariaLabel}` : `Play ${ariaLabel}`}
      className={`relative block w-full h-full overflow-hidden bg-zinc-100 dark:bg-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${ringClass} ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />

      {/* Subtle bottom vignette so progress bar stays legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
      />

      {/* Minimal frosted play/pause button chip */}
      <span
        aria-hidden="true"
        className={`absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-black/50 backdrop-blur-md border border-white/20 text-white transition-all duration-200 ${
          isAutoPlaying ? 'opacity-90' : 'opacity-95 group-hover:scale-105'
        }`}
      >
        {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
      </span>

      {/* Crisp thin scroll/playback progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/20"
      >
        <div
          className={`h-full bg-gradient-to-r ${barGradient} origin-left will-change-transform`}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </button>
  );
}
